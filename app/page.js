// "use client"

// import { useState } from "react";

// export default function NameDisplay() {
//   const [name, setName] = useState("");

//   return (
//     <div style={{ padding: "20px" }}>
//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <h2>Hello, {name}</h2>
//     </div>
//   );
// }
//"use client"
// import { useState } from "react";

// export default function Toggle() {
//   const [show, setShow] = useState(false);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"}
//       </button>

//       {show && <p>This text is visible!</p>}
//     </div>
//   );
// }
// "use client"
// import { useState } from "react";

// export default function InputExample() {
//   const [text, setText] = useState("");

//   return (
//     <div>
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type something..."
//       />
      
//       <p>You typed: {text}</p>

//       <button onClick={() => setText("")}>Clear</button>
//     </div>
//   );
// }
// 
// "use client";
// import { useEffect } from "react";

// export default function MountExample() {
//   useEffect(() => {
//     console.log("Component Mounted");
//   }, []);

//   return <h2>Check console</h2>;
// }
// 
// "use client";
// import { useState } from "react";

// export default function ShowHideMessage() {
//   const [show, setShow] = useState(false);

//   return (
//     <div>
//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide Message" : "Show Message"}
//       </button>

//       {show && <h3>Welcome Participants!</h3>}
//     </div>
//   );
// }
// 
// 
// 
// 
// 
// 
// "use client";
// import { useState } from "react";

// export default function ResetCounter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Count: {count}</h2>

//       <button onClick={() => setCount(prev => prev + 1)}>
//         Increase
//       </button>

//       <button onClick={() => setCount(prev => prev - 1)}>
//         Decrease
//       </button>

//       <button onClick={() => setCount(0)}>
//         Reset
//       </button>
//     </div>
//   );
// }
// "use client";
// import { useState } from "react";

// export default function TodoList() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const addTask = () => {
//     if (task.trim() !== "") {
//       setTasks([...tasks, task]);
//       setTask("");
//     }
//   };

//   return (
//     <div>
//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter task"
//       />
//       <button onClick={addTask}>Add</button>

//       <ul>
//         {tasks.map((t, index) => (
//           <li key={index}>{t}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// "use client";
// import { useState } from "react";

// export default function AddToCart() {
//   const [quantity, setQuantity] = useState(0);

//   return (
//     <div>
//       <h2>Product: Laptop</h2>
//       <p>Quantity: {quantity}</p>

//       <button onClick={() => setQuantity(prev => prev + 1)}>
//         +
//       </button>
//     </div>
//   );
// }
// "use client";
// import { useState } from "react";

// export default function ThemeToggle() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       style={{
//         backgroundColor: dark ? "black" : "white",
//         color: dark ? "white" : "black",
//         height: "100vh",
//         padding: "20px"
//       }}
//     >
//       <button onClick={() => setDark(!dark)}>
//         Toggle Theme
//       </button>
//       <h2>{dark ? "Dark Mode" : "Light Mode"}</h2>
//     </div>
//   );
// }
// 
// "use client";
// import { useState } from "react";

// export default function MultipleCounters() {
//   const [count1, setCount1] = useState(0);
//   const [count2, setCount2] = useState(0);
//   const [count3, setCount3] = useState(0);

//   return (
//     <div>
//       <h3>Counter 1: {count1}</h3>
//       <button onClick={() => setCount1(prev => prev + 1)}>+</button>

//       <h3>Counter 2: {count2}</h3>
//       <button onClick={() => setCount2(prev => prev + 1)}>+</button>

//       <h3>Counter 3: {count3}</h3>
//       <button onClick={() => setCount3(prev => prev + 1)}>+</button>
//     </div>
//   );
// }
// 'use client';
// import { useState } from "react";

// export default function Page() {
//   const [liked, setLiked] = useState(false);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">

//       <div className="max-w-sm rounded-xl shadow-lg bg-white p-6">

//         {/* Image */}
//         <img
//           src="https://th.bing.com/th/id/OIP.8txPISBrcaXrpUFAl4w95wHaIM?w=151&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
//           alt="SUNFLOWER"
//           className="w-full h-80 object-cover rounded-lg mb-4"
//         />

//         {/* Title */}
//         <h2 className="text-2xl font-bold mb-2 text-blue-600">
//           🌻 SUNFLOWER
//         </h2>

//         {/* Description */}
//         <p className="text-gray-600 mb-4">
//           This is a beautiful sunflower that symbolizes happiness and positivity.
//         </p>

//         {/* Like button */}
//         <button
//           onClick={() => setLiked(!liked)}
//           className="flex items-center gap-2 bg-pink-100 hover:bg-pink-200 px-4 py-2 rounded-lg transition"
//         >
//           <span className="text-3xl">
//             {liked ? "❤️" : "🤍"}
//           </span>
//           <span className="text-gray-700 font-medium">
//             {liked ? "Liked" : "Like"}
//           </span>
//         </button>

//       </div>

//     </div>
//   );
// }


import Header from "./components/header";
import Footer from "./components/footer";
import MoodList from "./components/moodlist";
import Section from "./components/section";

export default function Home() {
  const moods = [
    { date: "2026-02-20", mood: "😄", description: "Feeling happy today!" },
    { date: "2026-02-19", mood: "😴", description: "Very tired after work." },
    { date: "2026-02-18", mood: "😎", description: "Chilled and relaxed." }
  ];

  return (
    <>
      <Header />
      <Section>
        <MoodList moods={moods} />
      </Section>
      <Footer />
    </>
  );
}