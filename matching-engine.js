/**
 * Finds potential swap matches for a given user.
 *
 * @param {object} currentUser - The user for whom to find matches.
 * @param {Array<object>} allUsers - An array of all users.
 * @returns {Array<object>} - An array of potential swap matches.
 */
function findSwapMatches(currentUser, allUsers) {
    const matches = [];

    const userDuplicates = currentUser.collection.filter(item => item.owned > 1);
    const userWants = currentUser.wishlist;

    for (const otherUser of allUsers) {
        if (otherUser.id === currentUser.id) continue;

        const otherDuplicates = otherUser.collection.filter(item => item.owned > 1);
        const otherWants = otherUser.wishlist;

        // Simple two-way match: User A has what User B wants, and User B has what User A wants.
        const userGives = userDuplicates.filter(dup => otherWants.some(want => want.name === dup.name));
        const partnerGives = otherDuplicates.filter(dup => userWants.some(want => want.name === dup.name));

        if (userGives.length > 0 && partnerGives.length > 0) {
            matches.push({
                partner: otherUser,
                userGives,
                partnerGives,
                reason: "You both have something the other wants!"
            });
        }
    }

    return matches;
}
