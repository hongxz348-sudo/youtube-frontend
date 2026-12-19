import api from "@/lib/api"

const userService = {
    updateUser : async (user) =>{
        const response = await api.put("/users",user);
        return response.data;
    }
}
export default userService