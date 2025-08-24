import { avatars } from "../../../utils/Data/avatars";


export default function Avatars() {

    return (
        <div className="flex mt-[20px] lg:mt-[-30px]  justify-center xl:px-[69.5px] gap-[15px] h-[102.82px] lg:h-[333.99px] ">
            {avatars.map((avatar, index) => (
                <div key={index} className={` ${index === 0 || index === 6 ? 'hidden lg:flex' : 'flex'} ${avatar.flex} `}>
                    <div className={`${avatar.border}`} >
                        <div className={`${avatar.size}`}>
                            <img src={avatar.img} className="h-full rounded-full w-full" />
                        </div>
                    </div> </div>))}
        </div>

    );
}
