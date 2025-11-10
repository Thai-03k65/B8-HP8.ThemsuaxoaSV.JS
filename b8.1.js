const mixedArray = [1, 'a', 5, 'b', 'a', 8, 'c', 'b', 'a', 10, 'c', 12, 'a', 'hello'];

function countCharacterOccurrences(arr) {
    const charCounts = {};

    for (const element of arr) {

        if (typeof element === 'string') {
            const char = element;

            if (charCounts[char]) {
                charCounts[char] += 1;
            } else {
                charCounts[char] = 1;
            }
        }
    }

    return charCounts;
}

const result = countCharacterOccurrences(mixedArray);

console.log("Mảng đầu vào:", mixedArray);
console.log("---");
console.log("Kết quả đếm (Object):", result);
console.log("---");

for (const char in result) {
    console.log(`Ký tự '${char}' xuất hiện: ${result[char]} lần`);
}