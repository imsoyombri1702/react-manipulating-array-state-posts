import { useState } from "react";
import { postData } from "../raw-data/post-data";

function Posts() {
  // เก็บรายการ Post ไว้ใน state เพื่อให้ React render ใหม่เมื่อข้อมูลเปลี่ยน
  const [posts, setPosts] = useState(postData);


 // ----------  (Event Handlers) ----------

  // ฟังก์ชันนี้จะถูกเรียกเมื่อกดปุ่ม Like
  // รับ postId เข้ามาเพื่อให้รู้ว่ากดที่ Post ไหน
  function handleLike(postId) {
    // ใช้ค่าล่าสุดของ state แล้วสร้าง array ใหม่แทนการแก้ไข array เดิม
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        // เพิ่ม Like เฉพาะ Post ที่มี id ตรงกับปุ่มที่ถูกกด
        post.id === postId ? { ...post, likes: post.likes + 1 } : post,
      ),
    );
  }
  // ฟังก์ชันนี้จะถูกเรียกเมื่อกดปุ่ม Dislike
  // หลักการเหมือน handleLike แต่เป็นการลดจำนวน Like
  function handleDislike(postId) {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          // post.likes - 1 คือลดลง 1
          // Math.max(0, ...) คือเลือกค่าที่มากกว่าระหว่าง 0 กับผลลัพธ์
          // ผลคือ likes จะไม่มีวันติดลบ (ต่ำสุดคือ 0)
          ? { ...post, likes: Math.max(0, post.likes - 1) }
          : post,
      ),
    );
  }
// ---------- (JSX) ----------
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Posts</h1>
      <div className="post-list">
        {/* .map() ตรงนี้วนแต่ละ Post แล้วแปลงเป็น <div> เพื่อแสดงบนหน้าจอ */}
        {posts.map((post) => (
          // key ต้องใส่เสมอเมื่อ render รายการด้วย map
          // และต้องเป็นค่าที่ไม่ซ้ำกัน (ใช้ id) เพื่อให้ React แยกแต่ละรายการออก
          <div className="post-item" key={post.id}>
            <div className="post-header">
              {/* แสดงชื่อ Post โดยดึงจาก property title */}
              <h2>{post.title}</h2>
              <div className="post-social-media-stats">
                <span className="stats-topic">Likes: </span>
                {/* แสดงจำนวน Like ปัจจุบัน เมื่อ state เปลี่ยน ตัวเลขนี้จะอัปเดตเอง */}
                <span className="post-likes">{post.likes}</span>
              </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="post-actions">
              {/* ส่ง id ของ Post นี้ให้ handler เพื่ออัปเดตได้ถูกตัว */}
              <button
                className="like-button"
                onClick={() => handleLike(post.id)}
              >
                Like
              </button>
              <button
                className="dislike-button"
                onClick={() => handleDislike(post.id)}
              >
                Dislike
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
