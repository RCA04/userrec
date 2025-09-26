import api from "./api";


export const authService = {

    async register (userData){
        try{
            const response = await api.post('/api/signup', userData);
        
            return response.data;
        }
        catch(error){
            throw error
        }
    },

    async login (userData){
        try{
            const response = await api.post('/api/login',{
                user:userData.user,
                password:userData.password
            })

            if(response.data.token){
                const storage = userData.remember ? localStorage : sessionStorage;
                localStorage.setItem('auth_token', response.data.token);
            }

            return response.data
        }
        catch(error){
            throw error
        }
    },

    isAuthenticated(){
        return !!localStorage.getItem('auth_token');
    },

    async currentUser() {
        try {
            const token = localStorage.getItem('auth_token');
            const response = await api.get('/api/user', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            return response.data;
        }
        catch(error){
            throw error
        }
    },

    async logout(){
        try{
            await api.post('/api/user');
        }catch(error){
            throw error
        }finally{
            localStorage.removeItem('auth_token')
        }
    },

    async deleteUser(){
    try{
        const token = localStorage.getItem('auth_token')
        const response = await api.delete('/api/user',{
            headers:{
                'Authorization' : `Bearer ${token}`
            }
        });
        localStorage.removeItem('auth_token')
        return response.data
    } catch(error) {
        throw error
    }
},


 async updateUser(userData){
    try{
        const token = localStorage.getItem('auth_token')
        const response = await api.put('/api/user', userData,{
            headers: {
                'Authorization' : `Bearer ${token}`
            }
        });
       return response.data
        } catch(error){
            throw error;
        }
    }



}
