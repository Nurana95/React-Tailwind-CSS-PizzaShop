import { inputs } from "../../utils/Data/sign";
import SignUp from "../SignUp";

export default function LogIn() {
    return (
        <SignUp
            title="Log In"
            subtitle="Sing up"
            to="/signUp"
            input={inputs}
        />
    );
}
