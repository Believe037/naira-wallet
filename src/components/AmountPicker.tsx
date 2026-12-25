
import { useState } from "react"

const AmountPicker = () => {

    const [selected, setSelected] = useState<null | number>(null);

  return (
    <div>
      <button onClick={() => setSelected(0)}> ₦0 </button>
      <button onClick={() => setSelected(1000)}> ₦1,000 </button>
      <button onClick={() => setSelected(1500)}> ₦1,500 </button>
      <button onClick={() => setSelected(2000)}> ₦2,000 </button>
      { selected !== null ? <p>Selected amount: ₦{selected.toLocaleString()}</p> : <p>No amount selected</p> }
    </div>
  )
}

export default AmountPicker
