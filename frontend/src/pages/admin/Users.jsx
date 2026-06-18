import React, { useState, useEffect } from "react";
import { Trash2, Shield, User as UserIcon } from "lucide-react";
import api from "../../services/api";
import { toast } from "react-toastify";
const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/users");
      setUsers(data);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/users/${id}`);
        toast.success("User deleted");
        fetchUsers();
      } catch (error) {
        toast.error("Failed to delete user");
      }
    }
  };
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {" "}
      <div className="flex justify-between items-center mb-8">
        {" "}
        <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>{" "}
      </div>{" "}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {" "}
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading users...</div>
        ) : (
          <div className="overflow-x-auto">
            {" "}
            <table className="min-w-full divide-y divide-gray-200">
              {" "}
              <thead className="bg-gray-50">
                {" "}
                <tr>
                  {" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>{" "}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>{" "}
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>{" "}
                </tr>{" "}
              </thead>{" "}
              <tbody className="bg-white divide-y divide-gray-200">
                {" "}
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    {" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user._id.substring(0, 8)}...
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {" "}
                      <div className="flex items-center">
                        {" "}
                        <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          {" "}
                          <UserIcon className="h-4 w-4 text-blue-600" />{" "}
                        </div>{" "}
                        <div className="ml-4">
                          {" "}
                          <div className="text-sm font-medium text-gray-900">
                            {user.name}
                          </div>{" "}
                        </div>{" "}
                      </div>{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {" "}
                      <a
                        href={`mailto:${user.email}`}
                        className="hover:text-blue-600 hover:underline"
                      >
                        {user.email}
                      </a>{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {" "}
                      {user.role === "admin" ? (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 items-center">
                          {" "}
                          <Shield className="h-3 w-3 mr-1" /> Admin{" "}
                        </span>
                      ) : (
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {" "}
                          User{" "}
                        </span>
                      )}{" "}
                    </td>{" "}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {" "}
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        disabled={user.role === "admin"}
                        title={
                          user.role === "admin"
                            ? "Cannot delete admin"
                            : "Delete User"
                        }
                      >
                        {" "}
                        <Trash2 className="h-5 w-5" />{" "}
                      </button>{" "}
                    </td>{" "}
                  </tr>
                ))}{" "}
              </tbody>{" "}
            </table>{" "}
          </div>
        )}{" "}
      </div>{" "}
    </div>
  );
};
export default Users;
