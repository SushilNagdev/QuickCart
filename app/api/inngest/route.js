import { } from "inngest/next";
// import { } from "../../../inngest/client";
import { inngest, syncUserCreation, syncUserDeletion, syncUserUpdation } from "@/config/inngest";

//create an API that serves zaro functions

export const {GET, POST, PUT }= serves({
    client: inngest,
    function:[
       syncUserCreation,
       syncUserUpdation,
       syncUserDeletion

    ],
})