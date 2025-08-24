import { ball } from "../../../utils/Data/ball";


export default function Ball() {

    return (
        <div className="absolute top-0 left-0 w-full h-full z-[1]">
            {ball.map((ball, index) => (
                <div key={index} className={` rounded-full ${ball.sx}`} />

            ))}
        </div>
    );
}
