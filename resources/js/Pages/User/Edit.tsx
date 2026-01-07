import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { User, PaginatedData } from "@/types";
import { Head, useForm } from "@inertiajs/react";
import { FormEventHandler } from "react";
import TextInput from "@/Components/TextInput";
import InputLabel from "@/Components/InputLabel";
import InputError from "@/Components/InputError";
import TextAreaInput from "@/Components/TextAreaInput";
import PrimaryButton from "@/Components/PrimaryButton";
import Radio from "@/Components/Radio";
// import UserItem from "@/Components/UserItem";
// import { useRoute } from "../../../../vendor/tightenco/ziggy/src/js";
export default function Edit({
  roles,
  user,
  roleLabels,
}: {
  roles: any;
  user: User;
  roleLabels: Record<string, string>;
}) {
  // const route = useRoute();
  const { data, setData, processing, errors, put } = useForm({
    name: user.name,
    email: user.email,
    roles: user.roles,
  });
  const updateUser: FormEventHandler = (e) => {
    e.preventDefault();
    // console.log(data);
    put(route("user.update", user.id), {
      preserveScroll: true,
    });
    // post("/user");
  };

  const onRoleChange = (ev: any) => {
    console.log(ev.target.checked, ev.target.value);
    if (ev.target.checked) {
      setData("roles", [ev.target.value]);
    }
  };
  return (
    <AuthenticatedLayout
      header={
        <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
          Edit User {user.name}
        </h2>
      }
    >
      <Head title={"Edit User" + user.name} />

      <div className="mb-4 overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
        <div className="p-6 text-gray-900 dark:text-gray-100 flex gap-8">
          <form onSubmit={updateUser} className="w-full">
            <div className="mb-8">
              <InputLabel htmlFor="name" value="Name" />

              <TextInput
                id="name"
                disabled
                className="mt-1 block w-full"
                value={data.name}
                onChange={(e) => setData("name", e.target.value)}
                required
                isFocused
                autoComplete="name"
              />

              <InputError className="mt-2" message={errors.name} />
            </div>
            <div className="mb-8">
              <InputLabel htmlFor="email" value="Email" />

              <TextInput
                id="email"
                disabled
                className="mt-1 block w-full"
                value={data.email}
                onChange={(e) => setData("email", e.target.value)}
                required
              />

              <InputError className="mt-2" message={errors.email} />
            </div>
            <div className="mb-8">
              <h3 className="font-bold">Role</h3>
              {roles.map((role: any) => (
                <label key={role.id} className="flex items-center mb-3">
                  <Radio
                    name="roles"
                    checked={data.roles.includes(role.name)}
                    value={role.name}
                    onChange={onRoleChange}
                  />
                  <span className="ms-2 text-sm text-gray-600 dark:text-gray-400">
                    {roleLabels[role.name]}
                  </span>
                </label>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <PrimaryButton disabled={processing}>Save</PrimaryButton>
            </div>
          </form>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
