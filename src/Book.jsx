import useFetch from "./useFetch"

const Books = () => {
    const {data, loading, error} = useFetch("https://books-mhem.vercel.app/book")

    return(
    <div>
         <h1>All Books</h1>
        <ul>
        {data?.map(book => {
            <li>
                {book.title}
            </li>
        })}
    </ul>
    </div>
)
}
//console.log(data)



export default Books;