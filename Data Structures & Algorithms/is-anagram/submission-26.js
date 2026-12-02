class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    counter(string) {
        const map = {};
        for (let i = 0; i < string.length; i++) {
            if (string[i] in map) {
                map[string[i]] += 1;
            } else {
                map[string[i]] = 1;
            }
        }
        return map
    }
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }
        const countS = this.counter(s);
        const countT = this.counter(t);

        for (const ch in countS) {
            if (countS[ch] !== countT[ch]) {
                return false;
            }
        }

        return true;
    }
}
