import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  // Password Generator
  const passGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "@#%^&*~";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed]);

  useEffect(() => {
    passGenerator();
  }, [length, numAllowed, charAllowed, passGenerator]);

  // Copy Password
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    alert("✅ Password copied to clipboard!");
  }, [password]);

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 via-gray-900 to-black p-4">
      <div className="w-full max-w-md mx-auto shadow-2xl rounded-2xl px-6 py-6 my-8 
                      text-orange-400 bg-white/10 backdrop-blur-md border border-gray-500">
        
        <h1 className="text-white text-center text-2xl font-bold mb-6 tracking-wide">
          🔑 Password Generator
        </h1>

        {/* Input + Copy */}
        <div className="flex shadow-md rounded-lg overflow-hidden mb-6 bg-white">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-2 px-3 text-gray-800 text-lg font-semibold"
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 
                       text-white px-4 text-sm font-semibold transition-all"
          >
            Copy
          </button>
        </div>

        {/* Options */}
        <div className="space-y-4 text-sm">
          {/* Length Slider */}
          <div className="flex items-center justify-between">
            <label className="text-white font-medium">Length: {length}</label>
            <input
              type="range"
              min={6}
              max={30}
              value={length}
              className="cursor-pointer accent-blue-600 w-2/3"
              onChange={(e) => setLength(Number(e.target.value))}
            />
          </div>

          {/* Numbers */}
          <div className="flex items-center justify-between">
            <label htmlFor="numberInput" className="text-white font-medium">
              Include Numbers
            </label>
            <input
              type="checkbox"
              checked={numAllowed}
              id="numberInput"
              className="w-4 h-4 cursor-pointer accent-blue-600"
              onChange={() => setNumAllowed((prev) => !prev)}
            />
          </div>

          {/* Special Characters */}
          <div className="flex items-center justify-between">
            <label htmlFor="charInput" className="text-white font-medium">
              Include Special Characters
            </label>
            <input
              type="checkbox"
              checked={charAllowed}
              id="charInput"
              className="w-4 h-4 cursor-pointer accent-blue-600"
              onChange={() => setCharAllowed((prev) => !prev)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
