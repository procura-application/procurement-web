import type { PageRequestDto } from "@/features/utils/types";
import type { userForm } from "../types";
import { usersApiClient } from "./client"


export const getPermissions = async()=>{
    const response =  await usersApiClient.get('permissions');
    return response?.data?.data;
}

export const submitUserDetails = async(form:userForm)=>{
    return await usersApiClient.patch('',form);
}

export const getUsersList = async(page:PageRequestDto)=>{
    const response = await usersApiClient.get(`buyers?pageNumber=${page.pageNumber}&pageSize=${page.pageSize}`);
    return response?.data?.data;
}

export const getUserDetails = async(userId:string)=>{
    const response = await usersApiClient.get(`user?userId=${userId}`);
    return response?.data?.data;
}