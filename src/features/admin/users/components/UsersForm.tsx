import { Card, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { UserFormProps } from "../types"
import { useEffect } from "react"
import { Combobox, ComboboxChip, ComboboxChips, ComboboxChipsInput, ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxValue } from "@/components/ui/combobox"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import type { BusinessUnit } from "../../masters/business-unit/type"


const UsersForm:React.FC<UserFormProps> = ({loadActiveBusinessUnits,loadPermissions,businessUnitList,permissionsList,
  handleFormChange,handleBusinessUnitChange,handlePermissionsChange,handleSubmitForm,errors,handleOpenUsersChange,form
}) => {
    console.log("forms:",form);
    const selectedBuList = businessUnitList.filter((bu)=>form.businessUnitIdList.includes(bu.id ?? ''));
    useEffect(() => {
        loadActiveBusinessUnits();
        loadPermissions();
    }, []);

  return (
    <div>
    <div className="m-4 flex flex-col gap-2">
      {/* shadow-[#F8F7F2]/50 */}
      <Card className="shadow-md border-none ">
        <CardTitle>Basic Information</CardTitle>
         <div className="grid flex-1 auto-rows-min gap-6 px-4 md:grid-cols-2">
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name" className="font-bold">User Name</Label>
            <Input id="user-name-input" placeholder="Enter User Name" name="username"
            onChange={handleFormChange} value={form.username}
             />
             {errors.username!='' && 
             <Label className="text-red-700 text-sm">{errors.username}</Label>
             }
          </div>
            <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name" className="font-bold">First Name</Label>
            <Input id="first-name-input" placeholder="Enter First Name" name="firstName" 
            onChange={handleFormChange} value={form.firstName}
             />
             {errors.firstName!='' && 
             <Label className="text-red-700 text-sm">{errors.firstName}</Label>
             }
          </div>
            <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name" className="font-bold">Last Name</Label>
            <Input id="last-name-input" placeholder="Enter Last Name" name="lastName" 
            onChange={handleFormChange} value={form.lastName}
             />
             {errors.lastName!='' && 
             <Label className="text-red-700 text-sm">{errors.lastName}</Label>
             }
          </div>
            <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name" className="font-bold">Email</Label>
            <Input id="email-input" placeholder="Enter Email" name="email" type="email" 
            onChange={handleFormChange} value={form.email}
             />
             {errors.email!='' && 
             <Label className="text-red-700 text-sm">{errors.email}</Label>
             }
          </div>
          </div>
        </Card>
        <Card className="shadow-md border-none">
          <CardTitle >Assignment</CardTitle>
          <div className="grid flex-1 auto-rows-min gap-6 px-4 md:grid-cols-2">
            <div className="grid gap-3">
<Label htmlFor="sheet-demo-name" className="font-bold" id="business-unit-select">Business Unit</Label>
 <Combobox
      items={businessUnitList}
      multiple
      value={selectedBuList}
      itemToStringValue={(item:BusinessUnit) => item.businessUnitName ?? ''}
      
onValueChange={(values: BusinessUnit[]) =>
    handleBusinessUnitChange(
        values.map(value => value.id).filter((id): id is string => id !== undefined)
    )
}
>
      <ComboboxChips>
          <ComboboxValue>
      {(values) =>
        values.map((item:BusinessUnit) => (
          <ComboboxChip
            key={item.id}
            className="bg-green-800 text-white border-green-300"
          >
            {item.businessUnitName}
          </ComboboxChip>
        ))
      }
    </ComboboxValue>
        <ComboboxChipsInput placeholder="Business Units" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => {
            return <ComboboxItem key={item.id} value={item}>
              {item.businessUnitName}
            </ComboboxItem>
          }}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
    {errors.businessUnitIdList!='' && 
             <Label className="text-red-700 text-sm">{errors.businessUnitIdList}</Label>
             }
            </div>
              

          </div>
            
        </Card>
          <Card className="shadow-md border-none ">
        <CardTitle >Permissions</CardTitle>
        <h3 className="text-xl font-bold px-8 py-2">PR Permissions</h3>
         
          <FieldGroup className="grid grid-cols-4 px-10 py-2">
            {permissionsList.map((permission,index)=>(
                 <Field orientation="horizontal" key={index}>
        <Checkbox id="terms-checkbox" name="terms-checkbox"  
        onCheckedChange={(checked)=>handlePermissionsChange(permission.permissionKey,checked===true)}
        checked={form.permissionsList.includes(permission.permissionKey)}
        />
        <Label htmlFor="terms-checkbox" className="font-bold text-md">{permission.permissionLabel}</Label>
      </Field>
            ))}
           
          </FieldGroup>
            
           
            
          
        </Card>
       
    </div>
    <div className="flex justify-end px-4 py-2 gap-2">
      <Button variant="outline" className="p-5" onClick={handleOpenUsersChange}>Cancel</Button>
<Button className="  p-5" onClick={handleSubmitForm}>Submit</Button>

    </div>
     
    </div>
  )
}

export default UsersForm
