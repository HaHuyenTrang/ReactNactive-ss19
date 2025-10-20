import axiosInstance from "@/utils/axiosInstance";

// Lấy danh sách bình luận theo bài viết
export const getCommentsByPostId = async (articleId: string) => {
  const res = await axiosInstance.get(`/comments/article/${articleId}`);
  return res.data.data;
};

// Tạo mới
export const postComment = async (
  articleId: string,
  content: string,
  parentId?: string
) => {
  const body = parentId
    ? { articleId, content, parentId }
    : { articleId, content };

  const res = await axiosInstance.post(`/comments`, body);
  return res.data.data;
};

// sửa
export const updateComment = async (id: string, content: string) => {
  const res = await axiosInstance.put(`/comments/${id}`, { content });
  return res.data.data;
};

// Xóa
export const deleteComment = async (id: string) => {
  const res = await axiosInstance.delete(`/comments/${id}`);
  return res.data.data;
};