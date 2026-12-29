import type { ChangeEvent } from "react";
import type { ActiveBusinessUnit } from "../masters/business-unit/type";

export interface UserFormProps{

    loadActiveBusinessUnits: ()=>void;
    loadPermissions: ()=>void;
    businessUnitList: ActiveBusinessUnit[];
    permissionsList: PermissionsType[];
    handleFormChange: (event:ChangeEvent<HTMLInputElement>)=>void;
    handleBusinessUnitChange: (buValues:string[])=>void;
    handlePermissionsChange : (permission: string, checked: boolean)=>void;
    handleSubmitForm: ()=>void;
    errors: userFormErrors;
    handleOpenUsersChange: ()=>void;
    form: userForm;
}

export type PermissionsType = {
    permissionKey:string;
    permissionLabel:string;
}

export type userForm = {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    hierarchyLevel: "EMPLOYEE" | "MANAGER";
    permissionsList: string[];
    businessUnitIdList: string[];

}

export type userFormErrors = {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    businessUnitIdList: string;

}

export type userDetails = {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    hierarchyLevel: "EMPLOYEE" | "MANAGER";
    permissionsList: string[];
    buIdList: string[];

}