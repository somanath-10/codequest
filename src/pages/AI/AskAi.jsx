import React, { useState } from 'react';
import axios from 'axios'; // Ensure axios is installed: npm install axios

function AskAi() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    // Function to handle typing
    const handleChange = (e) => {
        setQuestion(e.target.value);
    };

    // Function to send question to YOUR Backend
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevents page reload
        if (!question) return;

        setLoading(true);
        setAnswer(""); // Clear previous answer

        try {
            // Make sure your Node.js server is running on port 5000
            const res = await axios.post('https://codequest-backend-9dso.onrender.com/questions/askgemini', { 
                question: question 
            });
            setAnswer(res.data.answer);
        } catch (error) {
            console.error(error);
            setAnswer("Error: Could not connect to backend.");
        }
        setLoading(false);
    };

    return (
        // Adjusted margins to prevent content being pushed off-screen
        <div className="flex-1 px-6 py-10 md:ml-[250px] bg-gray-100 min-h-screen">
            <div className="pt-16 max-w-4xl mx-auto">
                <h1 className='text-5xl font-bold mb-4'>Ask AI</h1>
                <p className='text-gray-600 mb-8'>Powered by Gemini</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <textarea
                        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        value={question}
                        onChange={handleChange}
                        placeholder='Type your question here...'
                        rows="4"
                    />
                    
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {loading ? 'Thinking...' : 'Get Answer'}
                    </button>
                </form>

                {/* Display the Answer */}
                {answer && (
                    <div className="mt-8 p-6 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
                        <h3 className="text-xl font-bold mb-2">AI Answer:</h3>
                        <p className="whitespace-pre-wrap text-gray-800 leading-relaxed">
                            {answer}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AskAi;