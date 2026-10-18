// Two sentences per paragraph. Japanese sentences are joined without a space.
export default function ReadingText({text,glue=' '}:{text:string;glue?:string}) {
 const sentences=text.match(/[^.!?。！？]+[.!?。！？]*[”’"」』)]*/g)?.map(s=>s.trim()).filter(Boolean)??[text];
 const paragraphs:string[]=[];
 for(let i=0;i<sentences.length;i+=2)paragraphs.push(sentences.slice(i,i+2).join(glue));
 return <>{paragraphs.map((paragraph,i)=><p key={i}>{paragraph}</p>)}</>;
}
