
type CardProps = {
    name: string;
    rollno: number;
    day: string;
    age: number;
};

const card = (props: CardProps) => {
    return ( 
        <>
            <h1>Name:{props.name}</h1>
            <h1>Roll No:{props.rollno}</h1>
            <h1>Day:{props.day}</h1>
            <h1>Age:{props.age}</h1>

        </>
     );
}
 
export default card;