import { auth } from "@clerk/nextjs/server";

const adminIds = [
  "user_2zXt3a0XKOp0PDAVlH4Cn5MKVrU", // Replace with your actual admin IDs
];

export const getIsAdmin=()=>{
const {userId}
= auth();

if (!userId){
return false;
}
return adminIds.indexOf(userId)!=-1;
};