type CardProps = {
    title : string;
    description : string;
}


export default function Home({title , description} : CardProps){
    return (
        <div className="card p-4 m-2 rounded bg-gray-800 w-fit">
        <h1 className="text-amber-300">{title}</h1>
        <p className="text-amber-300"> {description} </p>
        </div>
    )
}