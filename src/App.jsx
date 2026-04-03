import { useState } from "react";
import ItemList from "./components/ItemList";
import Pagination from "./components/Pagination";

function App() {

const [items] = useState([

{id:1,title:"Understanding JavaScript Closures",author:"John Doe",content:"Closures allow a function to access variables from an outer function."},
{id:2,title:"React useState Explained",author:"Sarah Lee",content:"useState lets functional components manage state."},
{id:3,title:"Async JavaScript Promises",author:"Michael Chen",content:"Promises help manage asynchronous operations."},
{id:4,title:"CSS Grid vs Flexbox",author:"Emma Wilson",content:"Both Grid and Flexbox help build responsive layouts."},
{id:5,title:"Handling Forms in React",author:"David Brown",content:"Controlled components help manage form inputs."},

{id:6,title:"React Component Architecture",author:"Sophia Davis",content:"Reusable components improve code maintainability."},
{id:7,title:"State Management Basics",author:"Daniel Garcia",content:"State manages dynamic data in React apps."},
{id:8,title:"Deploying Frontend Apps",author:"Olivia Martinez",content:"Frontend apps can be deployed using Netlify or Vercel."},
{id:9,title:"React Performance Tips",author:"James Anderson",content:"Optimizing renders improves performance."},
{id:10,title:"Modern CSS Tricks",author:"Isabella Taylor",content:"New CSS features help build modern UI."},

{id:11,title:"JavaScript Event Loop",author:"John Doe",content:"The event loop handles async tasks in JavaScript."},
{id:12,title:"React Props Guide",author:"Sarah Lee",content:"Props allow data passing between components."},
{id:13,title:"Async Await Explained",author:"Michael Chen",content:"Async await simplifies asynchronous code."},
{id:14,title:"Responsive Web Design",author:"Emma Wilson",content:"Responsive design adapts layouts to screen sizes."},
{id:15,title:"React Forms Guide",author:"David Brown",content:"Forms in React require controlled inputs."},

{id:16,title:"Component Reusability",author:"Sophia Davis",content:"Reusable components save development time."},
{id:17,title:"React Hooks Overview",author:"Daniel Garcia",content:"Hooks allow functional components to use state."},
{id:18,title:"Frontend Deployment",author:"Olivia Martinez",content:"Deploying apps makes them publicly accessible."},
{id:19,title:"Optimizing React Apps",author:"James Anderson",content:"Performance optimization improves UX."},
{id:20,title:"CSS Animations",author:"Isabella Taylor",content:"Animations add life to interfaces."},

{id:21,title:"Understanding DOM",author:"John Doe",content:"DOM represents HTML structure as objects."},
{id:22,title:"React Conditional Rendering",author:"Sarah Lee",content:"Conditional rendering displays UI dynamically."},
{id:23,title:"Promises vs Callbacks",author:"Michael Chen",content:"Promises improve async handling over callbacks."},
{id:24,title:"Mobile First Design",author:"Emma Wilson",content:"Designing mobile first ensures better responsiveness."},
{id:25,title:"React Project Structure",author:"David Brown",content:"Proper folder structure keeps projects organized."}

]);

const [selectedPost,setSelectedPost]=useState(null);
const [currentPage,setCurrentPage]=useState(1);

const itemsPerPage=5;

const indexOfLastItem=currentPage*itemsPerPage;
const indexOfFirstItem=indexOfLastItem-itemsPerPage;

const currentItems=items.slice(indexOfFirstItem,indexOfLastItem);

const totalPages=Math.ceil(items.length/itemsPerPage);

const pageNumbers=[];
for(let i=1;i<=totalPages;i++){
pageNumbers.push(i);
}

return(

<div style={{
minHeight:"100vh",
background:"linear-gradient(135deg,#667eea,#764ba2)",
padding:"40px",
fontFamily:"Arial"
}}>

<div style={{
maxWidth:"700px",
margin:"auto",
background:"white",
padding:"30px",
borderRadius:"12px",
boxShadow:"0 10px 25px rgba(0,0,0,0.2)"
}}>

<h1 style={{textAlign:"center"}}>Blog Posts</h1>

{selectedPost ? (

<div style={{
marginTop:"20px",
padding:"20px",
border:"1px solid #eee",
borderRadius:"10px",
background:"#f9f9ff"
}}>

<h2>{selectedPost.title}</h2>

<p><strong>Author:</strong> {selectedPost.author}</p>

<p style={{marginTop:"10px"}}>
{selectedPost.content}
</p>

<button
onClick={()=>setSelectedPost(null)}
style={{
marginTop:"15px",
padding:"8px 14px",
border:"none",
borderRadius:"6px",
background:"linear-gradient(135deg,#667eea,#764ba2)",
color:"white",
cursor:"pointer"
}}
>
Back to Posts
</button>

</div>

):( 

<>

<ItemList
items={currentItems}
setSelectedPost={setSelectedPost}
/>

<Pagination
currentPage={currentPage}
totalPages={totalPages}
setCurrentPage={setCurrentPage}
pageNumbers={pageNumbers}
/>

</>

)}

</div>

</div>

)

}

export default App;