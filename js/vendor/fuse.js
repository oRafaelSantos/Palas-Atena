/**
 * Fuse.js v7-compatible local UMD build for PALAS ATENA.
 * Implements Bitap approximate fuzzy matching, weighted multi-key scoring,
 * multi-token query evaluation, and match interval extraction without external
 * network dependencies (offline / file:// compatible).
 */
(function (root, factory) {
  if (typeof exports === "object" && typeof module === "object") {
    module.exports = factory();
  } else if (typeof define === "function" && define.amd) {
    define([], factory);
  } else {
    root.Fuse = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var MAX_BITS = 32;

  function isString(v) {
    return typeof v === "string";
  }

  function isNumber(v) {
    return typeof v === "number";
  }

  function isObject(v) {
    return typeof v === "object" && v !== null;
  }

  function defaultGetFn(obj, path) {
    if (!obj) return null;
    var parts = Array.isArray(path) ? path : String(path).split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return null;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function normalizeKeys(keys) {
    if (!Array.isArray(keys)) return [];
    return keys.map(function (key) {
      if (isString(key)) {
        return { name: key, path: key.split("."), weight: 1 };
      }
      if (Array.isArray(key)) {
        return { name: key.join("."), path: key, weight: 1 };
      }
      var rawName = key && key.name;
      var path = Array.isArray(rawName) ? rawName : String(rawName || "").split(".");
      var name = Array.isArray(rawName) ? rawName.join(".") : String(rawName || "");
      var weight = isNumber(key && key.weight) && key.weight > 0 ? key.weight : 1;
      return { name: name, path: path, weight: weight };
    }).filter(function (k) {
      return k.name.length > 0;
    });
  }

  function buildAlphabet(pattern) {
    var mask = {};
    var len = pattern.length;
    for (var i = 0; i < len; i++) {
      mask[pattern.charAt(i)] = 0;
    }
    for (var j = 0; j < len; j++) {
      mask[pattern.charAt(j)] |= 1 << (len - j - 1);
    }
    return mask;
  }

  function computeBitapScore(errors, patternLen, index, expectedLocation, distance, ignoreLocation) {
    var accuracy = patternLen > 0 ? errors / patternLen : 1;
    if (ignoreLocation) {
      return accuracy;
    }
    var proximity = Math.abs(expectedLocation - index);
    if (!distance) {
      return proximity ? 1.0 : accuracy;
    }
    return accuracy + proximity / distance;
  }

  function findAllSubstringIndices(text, pattern) {
    var indices = [];
    if (!pattern) return indices;
    var pos = 0;
    var step = Math.max(1, pattern.length);
    while (pos <= text.length - pattern.length) {
      var found = text.indexOf(pattern, pos);
      if (found === -1) break;
      indices.push([found, found + pattern.length - 1]);
      pos = found + step;
    }
    return indices;
  }

  function mergeIntervals(intervals) {
    if (!intervals || intervals.length === 0) return [];
    var sorted = intervals.slice().sort(function (a, b) {
      return a[0] - b[0] || a[1] - b[1];
    });
    var merged = [sorted[0].slice()];
    for (var i = 1; i < sorted.length; i++) {
      var prev = merged[merged.length - 1];
      var curr = sorted[i];
      if (curr[0] <= prev[1] + 1) {
        if (curr[1] > prev[1]) prev[1] = curr[1];
      } else {
        merged.push(curr.slice());
      }
    }
    return merged;
  }

  /**
   * Bitap fuzzy search for patterns up to MAX_BITS (32) characters.
   */
  function bitapSearchChunk(text, pattern, opts) {
    var patternLen = pattern.length;
    var textLen = text.length;
    if (patternLen === 0) {
      return { isMatch: true, score: 0, indices: [] };
    }
    if (textLen === 0) {
      return { isMatch: false, score: 1, indices: [] };
    }

    // Fast exact match check
    var exactIndices = findAllSubstringIndices(text, pattern);
    if (exactIndices.length > 0) {
      var bestExactScore = 1;
      for (var e = 0; e < exactIndices.length; e++) {
        var s = computeBitapScore(
          0,
          patternLen,
          exactIndices[e][0],
          opts.location,
          opts.distance,
          opts.ignoreLocation
        );
        if (s < bestExactScore) bestExactScore = s;
      }
      if (bestExactScore <= opts.threshold) {
        return {
          isMatch: true,
          score: bestExactScore,
          indices: opts.findAllMatches ? exactIndices : [exactIndices[0]]
        };
      }
    }

    var threshold = opts.threshold;
    var expectedLocation = opts.location;
    var distance = opts.distance;
    var ignoreLocation = opts.ignoreLocation;
    var minMatchCharLength = Math.max(1, opts.minMatchCharLength || 1);

    var maxErrors = Math.floor(threshold * patternLen);
    if (maxErrors <= 0) {
      return { isMatch: false, score: 1, indices: [] };
    }

    var alphabet = buildAlphabet(pattern);
    var matchMask = 1 << (patternLen - 1);

    var bestScore = threshold + 0.0001;
    var bestStart = -1;
    var bestEnd = -1;
    var lastBitArr = [];

    for (var d = 0; d <= maxErrors; d++) {
      var binMin = 0;
      var binMid = patternLen + textLen;
      var binMax = binMid;

      while (binMin < binMid) {
        var testScore = computeBitapScore(
          d,
          patternLen,
          expectedLocation + binMid,
          expectedLocation,
          distance,
          ignoreLocation
        );
        if (testScore <= threshold) {
          binMin = binMid;
        } else {
          binMax = binMid;
        }
        binMid = Math.floor((binMax - binMin) / 2 + binMin);
      }

      binMax = binMid;
      var start = ignoreLocation ? 1 : Math.max(1, expectedLocation - binMid + 1);
      var finish = ignoreLocation
        ? textLen + patternLen
        : Math.min(expectedLocation + binMid, textLen) + patternLen;

      var bitArr = new Array(finish + 2);
      bitArr[finish + 1] = (1 << d) - 1;

      for (var j = finish; j >= start; j--) {
        var charIndex = j - 1;
        var charMatch = charIndex < textLen ? (alphabet[text.charAt(charIndex)] || 0) : 0;

        if (d === 0) {
          bitArr[j] = ((bitArr[j + 1] << 1) | 1) & charMatch;
        } else {
          bitArr[j] =
            (((bitArr[j + 1] << 1) | 1) & charMatch) |
            (((lastBitArr[j + 1] | lastBitArr[j]) << 1) | 1) |
            lastBitArr[j + 1];
        }

        if (bitArr[j] & matchMask) {
          var score = computeBitapScore(
            d,
            patternLen,
            charIndex,
            expectedLocation,
            distance,
            ignoreLocation
          );
          if (score <= bestScore) {
            bestScore = score;
            bestStart = charIndex;
            bestEnd = Math.min(textLen - 1, charIndex + patternLen - 1);
            if (charIndex <= expectedLocation && !ignoreLocation) {
              break;
            }
          }
        }
      }

      lastBitArr = bitArr;

      if (
        computeBitapScore(d + 1, patternLen, expectedLocation, expectedLocation, distance, ignoreLocation) >
        bestScore
      ) {
        break;
      }
    }

    if (bestStart === -1 || bestScore > threshold) {
      return { isMatch: false, score: 1, indices: [] };
    }

    var matchedLen = bestEnd - bestStart + 1;
    if (matchedLen < minMatchCharLength) {
      return { isMatch: false, score: 1, indices: [] };
    }

    return {
      isMatch: true,
      score: bestScore,
      indices: [[bestStart, bestEnd]]
    };
  }

  function searchSinglePattern(text, pattern, opts) {
    if (pattern.length <= MAX_BITS) {
      return bitapSearchChunk(text, pattern, opts);
    }
    // Split long patterns into 32-char chunks
    var chunks = [];
    for (var i = 0; i < pattern.length; i += MAX_BITS) {
      chunks.push(pattern.slice(i, i + MAX_BITS));
    }
    var totalScore = 0;
    var allIndices = [];
    for (var c = 0; c < chunks.length; c++) {
      var res = bitapSearchChunk(text, chunks[c], opts);
      if (!res.isMatch) {
        return { isMatch: false, score: 1, indices: [] };
      }
      totalScore += res.score;
      allIndices = allIndices.concat(res.indices);
    }
    return {
      isMatch: true,
      score: totalScore / chunks.length,
      indices: mergeIntervals(allIndices)
    };
  }

  function searchFieldValue(rawValue, query, tokens, opts) {
    if (rawValue == null) {
      return { isMatch: false, score: 1, indices: [] };
    }

    var text = opts.isCaseSensitive ? String(rawValue) : String(rawValue).toLowerCase();
    var fullPattern = opts.isCaseSensitive ? query : query.toLowerCase();

    // 1. Try full query phrase first
    var fullResult = searchSinglePattern(text, fullPattern, opts);

    // 2. For multi-word queries, also evaluate individual tokens so concepts
    // appearing across a section or with slight typos still match accurately.
    if (tokens.length > 1) {
      var matchedTokens = 0;
      var tokenScoreSum = 0;
      var tokenIndices = [];

      for (var t = 0; t < tokens.length; t++) {
        var tok = opts.isCaseSensitive ? tokens[t] : tokens[t].toLowerCase();
        var tokRes = searchSinglePattern(text, tok, opts);
        if (tokRes.isMatch) {
          matchedTokens++;
          tokenScoreSum += tokRes.score;
          tokenIndices = tokenIndices.concat(tokRes.indices);
        }
      }

      if (matchedTokens > 0) {
        var coverage = matchedTokens / tokens.length;
        // Require at least half of query tokens to match (and all tokens for 2-word queries unless full phrase matched)
        var minRequired = tokens.length === 2 ? 2 : Math.ceil(tokens.length * 0.6);
        if (matchedTokens >= minRequired) {
          var avgTokenScore = tokenScoreSum / matchedTokens;
          var combinedTokenScore = Math.min(
            1,
            avgTokenScore * 0.85 + (1 - coverage) * 0.35 + 0.04
          );
          if (combinedTokenScore <= opts.threshold) {
            if (fullResult.isMatch && fullResult.score <= combinedTokenScore) {
              return {
                isMatch: true,
                score: fullResult.score,
                indices: mergeIntervals(fullResult.indices.concat(tokenIndices))
              };
            }
            return {
              isMatch: true,
              score: combinedTokenScore,
              indices: mergeIntervals(tokenIndices)
            };
          }
        }
      }
    }

    return fullResult;
  }

  function Fuse(list, options) {
    var cfg = isObject(options) ? options : {};
    this.options = {
      isCaseSensitive: Boolean(cfg.isCaseSensitive),
      includeScore: Boolean(cfg.includeScore),
      includeMatches: Boolean(cfg.includeMatches),
      minMatchCharLength: isNumber(cfg.minMatchCharLength) ? cfg.minMatchCharLength : 1,
      shouldSort: cfg.shouldSort !== undefined ? Boolean(cfg.shouldSort) : true,
      findAllMatches: Boolean(cfg.findAllMatches),
      keys: normalizeKeys(cfg.keys),
      location: isNumber(cfg.location) ? cfg.location : 0,
      threshold: isNumber(cfg.threshold) ? cfg.threshold : 0.6,
      distance: isNumber(cfg.distance) ? cfg.distance : 100,
      ignoreLocation: Boolean(cfg.ignoreLocation),
      ignoreFieldNorm: Boolean(cfg.ignoreFieldNorm),
      fieldNormWeight: isNumber(cfg.fieldNormWeight) ? cfg.fieldNormWeight : 1,
      getFn: typeof cfg.getFn === "function" ? cfg.getFn : defaultGetFn
    };
    this.setCollection(list);
  }

  Fuse.prototype.setCollection = function (list) {
    this._docs = Array.isArray(list) ? list : [];
  };

  Fuse.prototype.search = function (query, searchOpts) {
    var q = isString(query) ? query.trim() : "";
    if (!q) return [];

    var opts = this.options;
    var limit = isObject(searchOpts) && isNumber(searchOpts.limit) ? searchOpts.limit : -1;
    var tokens = q.split(/\s+/).filter(function (t) {
      return t.length >= Math.max(1, opts.minMatchCharLength);
    });
    if (tokens.length === 0) {
      tokens = [q];
    }

    var results = [];
    var keys = opts.keys;

    for (var i = 0; i < this._docs.length; i++) {
      var item = this._docs[i];

      if (keys.length === 0) {
        var strVal = isString(item) ? item : "";
        var directMatch = searchFieldValue(strVal, q, tokens, opts);
        if (directMatch.isMatch) {
          var directEntry = { item: item, refIndex: i };
          if (opts.includeScore) directEntry.score = directMatch.score;
          if (opts.includeMatches) {
            directEntry.matches = [{ value: strVal, indices: directMatch.indices }];
          }
          results.push(directEntry);
        }
        continue;
      }

      var bestWeightedScore = Infinity;
      var totalWeight = 0;
      var weightedSum = 0;
      var matchedKeys = [];

      for (var k = 0; k < keys.length; k++) {
        var keyObj = keys[k];
        var rawVal = opts.getFn(item, keyObj.path);
        var values = Array.isArray(rawVal) ? rawVal : [rawVal];

        for (var v = 0; v < values.length; v++) {
          var fieldVal = values[v];
          if (fieldVal == null || fieldVal === "") continue;

          var fieldRes = searchFieldValue(fieldVal, q, tokens, opts);
          if (fieldRes.isMatch) {
            // Higher weight reduces effective score (improving rank)
            var adjustedScore = fieldRes.score / Math.pow(keyObj.weight, 0.55);
            if (adjustedScore < bestWeightedScore) {
              bestWeightedScore = adjustedScore;
            }
            weightedSum += adjustedScore * keyObj.weight;
            totalWeight += keyObj.weight;

            if (opts.includeMatches) {
              matchedKeys.push({
                key: keyObj.name,
                value: String(fieldVal),
                indices: fieldRes.indices
              });
            }
          }
        }
      }

      if (matchedKeys.length > 0 || bestWeightedScore < Infinity) {
        var avgWeighted = totalWeight > 0 ? weightedSum / totalWeight : bestWeightedScore;
        // Blend best single-field match (75%) with multi-field corroboration (25%)
        var finalScore = Math.max(0, Math.min(1, bestWeightedScore * 0.75 + avgWeighted * 0.25));

        var entry = { item: item, refIndex: i };
        if (opts.includeScore) entry.score = finalScore;
        if (opts.includeMatches) entry.matches = matchedKeys;
        results.push(entry);
      }
    }

    if (opts.shouldSort) {
      results.sort(function (a, b) {
        var sa = isNumber(a.score) ? a.score : 0;
        var sb = isNumber(b.score) ? b.score : 0;
        return sa - sb || a.refIndex - b.refIndex;
      });
    }

    if (limit > 0 && results.length > limit) {
      return results.slice(0, limit);
    }

    return results;
  };

  return Fuse;
});
