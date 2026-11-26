import "./Accordion.css";
import {useState} from 'react'

export default function Accordion(props) {
    const [expandAccordion, setExpandAccordion] = useState(false)
    const [openIndex, setOpenIndex] = useState(null)
    
    const { items, renderHeader, renderBody} = props
  return (

    <div className="accordionContainer" > <h4 onClick={()=>{setExpandAccordion(!expandAccordion)}}>Reviews &darr;</h4>
      {expandAccordion && items.map((item,index) => {
        return (
            
        <div className="accordionItem" key={index} onClick={()=>setOpenIndex(openIndex === index ? null : index)}>
          <div className="accordionHeader">
            {   
                 renderHeader(item)

            } 
            
        

          </div>
         { openIndex === index && <div className="accordionBody">

            {
                renderBody(item)
                }
      
          </div>
      }
        </div>
        )
      })}
    </div>
  );
}


// import "./Accordion.css";
// import {useState} from 'react'

// export default function Accordion(props) {
//     const [expandAccordion, setExpandAccordion] = useState(false)
//     const [openIndex, setOpenIndex] = useState(null)
    
//   return (
//     <div className="accordionContainer" > <h4 onClick={()=>{setExpandAccordion(!expandAccordion)}}>Reviews &darr;</h4>
//       {expandAccordion && props.items.map((item,index) => {
//         return (
//         <div className="accordionItem" onClick={()=>setOpenIndex(openIndex === index ? null : index)}>
//           <div className="accordionHeader">
//             <h5>
//               {item.comment} {item.rating}*    &darr;
//             </h5>
//           </div>
//          { openIndex === index && <div className="accordionBody">
//             <p>{item.reviewerName}</p>&nbsp; &nbsp;
//             <p>{item.reviewerEmail}</p>
//           </div>
//       }
//         </div>
//         )
//       })}
//     </div>
//   );
// }
