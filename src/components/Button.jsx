import { useState } from "react";

export default function Button({count,onClic}){


    return(
        <button onClick={onClic}>Hiciste clic {count} veces</button>
    )
}

