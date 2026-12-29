import { Button } from "@/components/ui/button"
import TitleTypography from "@/features/components/TitleTypography"
import useUsers from "./useUsers"
import UsersForm from "./components/UsersForm";
import { DataTable } from "@/features/data-table/DataTable";

const UserListingPage = () => {
    const {openUsersPage,handleOpenUsersPage,loadActiveBusinessUnits,
      loadPermissions,activeBuList,permissionsList,
    handleFormChange,handleBusinessUnitChange,handlePermissionsChange,handleSubmitForm,errors,
  rowCount,rows,columns,pagination,setPagination,form
  } = useUsers();
  return (
    <div>
      <TitleTypography
      title="Users"
      />

     { !openUsersPage && <div className="my-4 flex justify-end px-4">
        <Button onClick={handleOpenUsersPage}>Add User</Button>
      </div> }

      {!openUsersPage && 
      
      <DataTable
      columns={columns}
      rowCount={rowCount}
      data={rows}
      pagination={pagination}
      setPagination={setPagination}

      />
      }

      {openUsersPage && 
      
      <UsersForm
      loadActiveBusinessUnits={loadActiveBusinessUnits}
      loadPermissions={loadPermissions}
      businessUnitList={activeBuList ?? []}
      permissionsList={permissionsList ?? []}
      handleBusinessUnitChange={handleBusinessUnitChange}
      handleFormChange={handleFormChange}
      handlePermissionsChange={handlePermissionsChange}
      handleSubmitForm={handleSubmitForm}
      errors={errors}
      handleOpenUsersChange={handleOpenUsersPage}
      form={form}
      />
      
      }
    </div>
  )
}

export default UserListingPage
