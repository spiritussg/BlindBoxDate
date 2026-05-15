/*
    This file contains the core logic for the swap-matching algorithm.
*/

/**
 * Finds potential swap matches between the current user and other collectors.
 * 
 * @param {object} currentUser The user for whom to find matches.
 * @param {Array<object>} otherUsers A list of other users to compare against.
 * @returns {Array<object>} A list of potential swap matches.
 */
export function findSwapMatches(currentUser, otherUsers) {
    const matches = [];

    for (const otherUser of otherUsers) {
        if (otherUser.id === currentUser.id) continue;

        const theirDuplicates = otherUser.collection.filter(item => item.duplicate > 0);
        const myDuplicates = currentUser.collection.filter(item => item.duplicate > 0);

        const theyWant = theirDuplicates.filter(theirItem => 
            currentUser.wishlist.some(myItem => myItem.series === theirItem.series && myItem.name === theirItem.name)
        );

        const iWant = myDuplicates.filter(myItem =>
            otherUser.wishlist.some(theirItem => theirItem.series === myItem.series && theirItem.name === myItem.name)
        );

        if (theyWant.length > 0 || iWant.length > 0) {
            matches.push({
                user: otherUser,
                theyWant,
                iWant,
                // Simple match score for ranking
                score: (theyWant.length + iWant.length)
            });
        }
    }

    // Sort matches by score
    return matches.sort((a, b) => b.score - a.score);
}
