class Solution {
    /**
     * @param {number[]} g
     * @param {number[]} s
     * @return {number}
     */
    findContentChildren(g, s) {
        let i = 0,
            j = 0;
        g.sort((a, b) => a - b);
        s.sort((a, b) => a - b);
        while (i < g.length) {
            while (j < s.length && g[i] > s[j]) {
                j++;
            }
            if (j === s.length) {
                break;
            }
            i++;
            j++;
        }
        return i;
    }
}
