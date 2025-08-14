function longestWord<T extends string>(sentence: T): string {
    const words = sentence.split(" ");
    let longest = "";

    for (const word of words) {
        const uniqueChars = new Set(word);
        if (uniqueChars.size === word.length && word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(longestWord("hello world apple banana orange pumpkin cucumber"));