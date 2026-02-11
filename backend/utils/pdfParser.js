const fs = require('fs');
const pdf = require('pdf-parse');

const parsePDF = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const data = await pdf(dataBuffer);
        return data.text; // এটি পিডিএফের সব টেক্সট রিটার্ন করবে
    } catch (error) {
        console.error("PDF Parsing Error:", error);
        throw new Error("আপনার PDF ফাইলটি পড়া যাচ্ছে না।");
    }
};

module.exports = parsePDF;