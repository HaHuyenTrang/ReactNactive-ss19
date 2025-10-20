import axiosInstance from "../utils/axiosInstance";


//api lấy bài viết
export const getPosts = async () => {
    const reponse = await axiosInstance.get('/articles/all');
    console.log("11111111111",reponse.data);
    
   return reponse.data.data?.items || reponse.data.data || [];
}

// api lấy bài viết theo id
  export const getPostsById = async (id: string) => {
  const response = await axiosInstance.get(`/articles/${id}`);
  return response.data.data;
};

