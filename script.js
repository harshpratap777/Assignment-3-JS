// 1. Count Characters
function countCharacters(S) {
    let lower = 0, upper = 0;
    for (let ch of S) {
        if (ch >= 'a' && ch <= 'z') lower++;
        else if (ch >= 'A' && ch <= 'Z') upper++;
    }
    return [lower, upper];
}
console.log("Count Characters:", countCharacters("AbaDd"));

// 2. Count the Heads
function CountHead(S) {
    let obj = {};
    for (let ch of S) {
        obj[ch] = (obj[ch] || 0) + 1;
    }
    return Object.entries(obj).map(([key, val]) => key + val).join('');
}
console.log("Count the Heads:", CountHead("prepbytes"));

// 3. Count the Vowels
function countVowel(S) {
    let vowels = "aeiouAEIOU";
    let count = 0;
    for (let ch of S) {
        if (vowels.includes(ch)) count++;
    }
    return count;
}
console.log("Count the Vowels:", countVowel("Prepbytes"));

// 4. Concatenate Strings
function Concatenate_Strings(S1, S2) {
    return S1 + S2;
}
console.log("Concatenate Strings:", Concatenate_Strings("Prep", "bytes"));

// 5. Find Length
function findLength(S) {
    return S.length;
}
console.log("Find Length:", findLength("Prepbytes"));

// 6. Find the Winner
function Game_Winner(S) {
    let a = 0, d = 0;
    for (let ch of S) {
        if (ch === 'A') a++;
        else if (ch === 'D') d++;
    }
    if (a > d) return "Aditya";
    else if (d > a) return "Danish";
    else return "Draw";
}
console.log("Find the Winner:", Game_Winner("ADDAAADDDDD"));

// 7. Join Strings
function joinStrings(S1, S2) {
    return S1 + S2;
}
console.log("Join Strings:", joinStrings("PrepBytes", "Technologies"));

// 8. Palindrome Check
function Plain_Check(S) {
    let reversed = S.split('').reverse().join('');
    return S === reversed ? "True" : "False";
}
console.log("Palindrome Check:", Plain_Check("naman"));

// 9. Reverse String
function reverseString(S) {
    return S.split('').reverse().join('');
}
console.log("Reverse String:", reverseString("I am harsh"));

// 10. Match Strings
function String_Match(S1, S2) {
    return S1 === S2 ? "YES" : "NO";
}
console.log("Match Strings:", String_Match("Prepbytes", "Prepbytes"));

// 11. String Replace
function stringReplace(S, pattern, text) {
    return S.replace(pattern, text);
}
console.log("String Replace:", stringReplace("Hi, I am You", "You", "Prepbytes"));

// 12. Split String
function stringSplit(S) {
    return S.split(" ");
}
console.log("Split String:", stringSplit("I am utkarsh raj"));

// 13. Count Vowels and Consonants
function countAlphabets(S) {
    let vowels = "aeiouAEIOU";
    let vowelCount = 0, consonantCount = 0;
    for (let ch of S) {
        if (/[a-zA-Z]/.test(ch)) {
            if (vowels.includes(ch)) vowelCount++;
            else consonantCount++;
        }
    }
    return { vowels: vowelCount, consonants: consonantCount };
}
console.log("Count Vowels and Consonants:", countAlphabets("prepbytes"));
