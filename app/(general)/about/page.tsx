import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About description",
  keywords: ['About', 'Description'],
};


export default function AboutPage() {
  return (
    <div> 
       <span className="text-5xl font-bold">About Page</span>
    </div>
   
    
  );
}

