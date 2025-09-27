import { categories } from "../data/categories"

export default function Form() {
 return (
  <form
   className="form"
  >
    <div className="div-3">
     <label htmlFor="category">Categoria:</label>
     <select
     className="select"
     id="category"
     >
      {categories.map(category => (
        <option></option>
      ))}
     </select>
    </div>
  </form>
 )
}