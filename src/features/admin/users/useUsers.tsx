import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ChangeEvent } from "react";
import { getActiveBusinessUnits } from "../masters/business-unit/api";
import type { ActiveBusinessUnit } from "../masters/business-unit/type";
import { toast } from "react-toastify";
import { type userFormErrors, type PermissionsType, type userForm } from "./types";
import { getPermissions, getUserDetails, getUsersList, submitUserDetails } from "./api/api";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/utils/types";
import type { User } from "@/auth/types";
import type { ColumnDef, PaginationState } from "@tanstack/react-table";
import type { features } from "@/features/data-table/data-table-features";
import StatusBadge from "@/features/components/StatusBadge";
import { masterStatusConfig } from "../masters/utils/statusConfig";
import { Pencil } from "lucide-react";

export default function useUsers(){

    const [openUsersPage,setOpenUsersPage] = useState<boolean>(false);
    const [activeBuList,setActiveBuList] = useState<ActiveBusinessUnit[]>();
    const [permissionsList,setPermissionsList] = useState<PermissionsType[]>();
    const [form,setForm] = useState<userForm>({
        username:'',
        email:'',
        firstName:'',
        lastName:'',
        hierarchyLevel: "EMPLOYEE",
        permissionsList:[],
        businessUnitIdList:[]
    });
     const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
    const [errors,setErrors] = useState<userFormErrors>({
        username:'',
        email:'',
        firstName:'',
        lastName:'',
        businessUnitIdList:''
    });
    const {refetch:fetchActiveBusinessUnits} = useQuery({
        queryKey:["active-business-units",],queryFn:async ()=>{
            try {   
                           return await getActiveBusinessUnits();

            } catch (error) {
                console.log("Error:",error);
                toast.error("Error Loading Active Business Units");
            }
        },
        enabled: false
    });
    const {refetch:fetchPermissions} = useQuery({
        queryKey:["functional-permissions",],queryFn:async ()=>{
            try {   
                           return await getPermissions();

            } catch (error) {
                console.log("Error:",error);
                toast.error("Error Loading Permissions");
            }
        },
        enabled: false
    });

    const query = useQueryClient();
  const fetchUserDetails = async (userId: string) => {
    return query.query({
        queryKey: ["user-details", userId],
        queryFn: () => getUserDetails(userId),
    });
};
    const saveUserMutation = useMutation(({
        mutationFn: submitUserDetails,
        onSuccess : async ()=>{
            toast.success("User Saved Successfully");
            setOpenUsersPage(false);
            await query.invalidateQueries({
                queryKey:["usersList"]
            }).catch((e)=>{
                console.log("error:",e);
            });
            
        },
        onError(error:AxiosError<ApiResponse<User>>) {
            toast.error(error?.response?.data?.message ?? 'Error While Submitting')
        },
    }));
    const {data:usersList} = useQuery({
        queryKey:["usersList"],
        queryFn: async ()=>{
            return await getUsersList(pagination);
        }
    })
    const loadActiveBusinessUnits = async ()=>{
        const response = await fetchActiveBusinessUnits();
        setActiveBuList(response?.data ?? []);
    }
    const loadPermissions = async ()=>{
       const response = await fetchPermissions();
        setPermissionsList(response?.data ?? []);
        
    }

    const handleOpenUsersPage = ()=>{
        setOpenUsersPage(!openUsersPage);
    }

    const handleFormChange = (event:ChangeEvent<HTMLInputElement>)=>{
        event.preventDefault();
        const {name,value} = event.target;
        setForm((prev)=>({
            ...prev,[name]:value
        }));

    }

    const handleBusinessUnitChange = (buValues:string[])=>{
     
        setForm((prev)=>({
            ...prev,
            businessUnitIdList: buValues
        }))
    };

    const handlePermissionsChange = (permission: string, checked: boolean) => {
    setForm(prev => ({
        ...prev,
        permissionsList: checked
            ? [...prev.permissionsList, permission]
            : prev.permissionsList.filter(p => p !== permission)
    }));

    
};

const handleSubmitForm = ()=>{
        console.log("form:",form);
        if(!validateUserForm()){
            saveUserMutation.mutate(form);
        }
    }

    const validateUserForm = ()=>{
        setErrors({
        username:'',
        email:'',
        firstName:'',
        lastName:'',
        businessUnitIdList:''
    });
        let errorPresent = false;
                if(form.username=='') {
                    setErrors((prev)=>({
                    ...prev,username: 'Please Enter username'
                }))
            errorPresent = true;
const section = document.getElementById("user-name-input");
section?.scrollIntoView({ behavior: "smooth" });

            }
            if(form.firstName==''){
                setErrors((prev)=>({
                    ...prev,firstName: 'Please enter first name'
                }));
                 errorPresent = true;
                 const section = document.getElementById("first-name-input");
section?.scrollIntoView({ behavior: "smooth" });
            }

            if(form.lastName==''){
                setErrors((prev)=>({
                    ...prev,lastName: 'Please Enter Last Name'
                }));
                 errorPresent = true;
                 const section = document.getElementById("last-name-input");
section?.scrollIntoView({ behavior: "smooth" });
            }

            if(form.email==''){
                setErrors((prev)=>({
                    ...prev,email:'Please Enter Email'
                }));
                 errorPresent = true;
                 const section = document.getElementById("email-input");
section?.scrollIntoView({ behavior: "smooth" });
            }

            if(form.businessUnitIdList.length<=0){
                setErrors((prev)=>({
                    ...prev,businessUnitIdList:'Please Select Atleast one business unit'
                }));
                 errorPresent = true;
                 const section = document.getElementById("business-unit-select");
section?.scrollIntoView({ behavior: "smooth" });
            }
                return errorPresent;
    }
    const columns: Array<ColumnDef<typeof features, User>> = [
        {
           accessorKey:'username',
           header:'User Name'
        },
          {
           accessorKey:'email',
           header:'Email'
        },
          {
           accessorKey:'firstName',
           header:'First Name'
        },
          {
           accessorKey:'lastName',
           header:'Last Name'
        },
        {
            accessorKey:'status',
            header:'Status',
             cell : ({row}) =>{

                return <StatusBadge
                 status={row?.original.status ?? 'NOTFOUND'}
                    config={masterStatusConfig}
                >

                </StatusBadge>
            }
        },
         {
          accessorKey:'Actions',
          cell:({row})=>{
            //const status = row.original.status 
            return <div className="flex gap-2">
            <Pencil size={15} className="cursor-pointer" onClick={()=>handleUpdate(row.original.userId ?? '')}/>
            </div>
          }
        }
       

    ];

    const handleUpdate = async (userId:string)=>{

        if(userId=='') toast.error("Cannot Get invalid user");
        const user = await fetchUserDetails(userId);
        setForm({
            username: user?.username ?? '',
            firstName: user?.firstName ?? '',
            lastName: user?.lastName ?? '',
            email: user?.email ?? '',
            hierarchyLevel: user?.hierarchyLevel ?? '',
            permissionsList:user?.permissionsList ?? [],
            businessUnitIdList: user?.buIdList ?? []

        });
        setOpenUsersPage(true);

    }
    return {openUsersPage,handleOpenUsersPage,activeBuList,
        loadActiveBusinessUnits,loadPermissions,permissionsList,handleFormChange,handleBusinessUnitChange
    ,handlePermissionsChange,handleSubmitForm,errors,pagination,setPagination,rows: usersList?.content ?? []
,columns, rowCount:usersList?.totalElements ?? 0,form
}
}