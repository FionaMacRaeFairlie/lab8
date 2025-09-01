import { useState } from "react";
import Star from "./Star";
import { useLocalStorage } from "./useLocalStorage";

export default function StarRating({position, totalStars = 5 }) {
//   const [selectedStars, setSelectedStars] = useState(3);
  const createArray = length => [...Array(length)];
  let positionInMenu = JSON.stringify(position);
  const [selectedStars, setSelectedStars] =  useLocalStorage( positionInMenu, 3);

  return (
    <div> My rating: {createArray(totalStars).map((n, i) => (
        <Star
          key={i}
          selected={selectedStars > i}
          onSelect={() => setSelectedStars(i + 1)}
        />
      ))}
      <p>
        {selectedStars} of {totalStars} selected.
      </p>
    </div>
  );
}

// import { useState } from "react";
// import Star from "./star";

// export default function StarRating({ totalStars = 5 }) {
//   const [selectedStars, setSelectedStars] = useState(3);
//   const createArray = length => [...Array(length)];
//   return (
//     <div>
//       {createArray(totalStars).map((item, index) => (
//         <Star
//           key={index}
//           selected={selectedStars > index}
//           onSelect={() => setSelectedStars(index + 1)}
//         />
//       ))}
//       <p>
//         {selectedStars} of {totalStars} selected.
//       </p>
//     </div>
//   );
// }
