// /src/pages/HomePage.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoomCard from '../components/RoomCard';
import ReviewCard from '../components/ReviewCard';
import reviewService from '../services/review.service'; 
import roomService from '../services/room.service'; 
import anhnen from '../assets/pexels-pixabay-53464.jpg';

const HomePage = () => {
  const navigate = useNavigate();
  
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [error, setError] = useState(null); // Lỗi chung của trang


  /**
   * Hàm xử lý khi nhấn "Đặt ngay" – GIỐNG HỆT RoomsPage
   */
  const handleBookNowClick = (room) => {
    // Kiểm tra xem phòng có thể đặt được không
    if (room.status !== "available") {
      const statusMessages = {
        cleaning: "Phòng đang được dọn dẹp, không thể đặt vào lúc này.",
        maintenance: "Phòng đang bảo trì, không thể đặt vào lúc này.",
        offline: "Phòng đã được đặt, không thể đặt vào lúc này.",
      };
      alert(statusMessages[room.status] || "Phòng không thể đặt vào lúc này.");
      return;
    }

    const bookingData = {
      roomId: room.id,
      roomType: room.type.name || room.title || "Không xác định",
      roomNumber: room.code,
      price: room.price || room.roomType?.basePrice || room.pricePerNight || 0,
      roomTitle: room.title,
      roomDescription: room.description,
      roomArea: room.area,
      roomCapacity: room.roomType?.maxGuests || room.capacity || 2,
      roomImages: room.images,
      status: room.status,
    };

    navigate("/booking", {
      state: {
        preFilledData: bookingData,
        fromRoomPage: true,
      },
    });
  };

  /**
   * Hàm chuyển đổi DTO từ backend sang cấu trúc mà <ReviewCard> mong đợi.
   */
  const formatReviewForCard = (dto) => {
    return {
      id: dto.id,
      name: dto.userFullName || 'Khách ẩn danh', 
      comment: dto.content,
      rating: dto.rating,
      title: dto.title,
      images: dto.images || [],
      videos: dto.videos || [],
      createdAt: dto.createdAt
    };
  };

  // Fetch 3 phòng nổi bật
  useEffect(() => {
    const fetchFeaturedRooms = async () => {
      try {
        setLoadingRooms(true);
        const response = await roomService.getAllRooms({ page: 0, size: 3 });
        setFeaturedRooms(response.content || []); 
      } catch (err) {
        console.error("Lỗi khi tải phòng nổi bật:", err);
        setError("Không thể tải phòng nổi bật.");
      } finally {
        setLoadingRooms(false);
      }
    };
    fetchFeaturedRooms();
  }, []);

  // Fetch reviews
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoadingReviews(true);
        const dtoList = await reviewService.getAllReviews();
        const formattedReviews = dtoList.map(formatReviewForCard);
        setReviews(formattedReviews);
      } catch (err) {
        console.error("Lỗi khi tải đánh giá:", err);
        if (!error) { 
            setError("Không thể tải danh sách đánh giá.");
        }
      } finally {
        setLoadingReviews(false);
      }
    };
    fetchReviews();
  }, [error]); 

  return (
    <div>
      {/* Hero Section */}
    <section
  className="h-screen flex items-center justify-center text-center -mt-20 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${anhnen})`,
  }}
>
  <div className="animate-fade-in bg-opacity-40 w-full h-full flex items-center justify-center">
    <div className="text-white px-4">
      <h2 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
        Chào mừng đến La Rosé
      </h2>
      <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
        Trải nghiệm nghỉ dưỡng sang trọng với phong cách nữ tính tinh tế
      </p>
      <button 
        onClick={() => navigate('/rooms')} 
        className="bg-gradient-to-r from-pink-400 to-rose-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
      >
        Đặt phòng ngay
      </button>
    </div>
  </div>
</section>

      {/* Featured Rooms */}
      <section className="container mx-auto px-6 py-16">
        <h3 className="font-playfair text-4xl font-bold text-center text-rose-deep mb-12">Phòng nổi bật</h3>
        
        {loadingRooms ? (
            <p className="text-center text-gray-600">Đang tải phòng...</p>
       ) : error && featuredRooms.length === 0 ? (
          // ✅ SỬA: Dùng style giống RoomsPage
            <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {featuredRooms.map(room => (
              <RoomCard 
                key={room.id} 
                room={room} 
                primaryImageUrl={
                  room.images?.find(img => img.isPrimary)?.url || room.images?.[0]?.url
                }
                onBookNow={() => handleBookNowClick(room)} 
              />
            ))}
          </div>
        )}
      </section>

      {/* Reviews Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h3 className="font-playfair text-4xl font-bold text-center text-rose-deep mb-12">Đánh giá của khách hàng</h3>
          
          {loadingReviews ? (
            <p className="text-center text-gray-600">Đang tải đánh giá...</p>
       ) : error && reviews.length === 0 ? (
          // ✅ SỬA: Dùng style giống RoomsPage
              <div className="text-center text-red-600 bg-red-50 p-4 rounded-lg">{error}</div>
          ) : (
            <>
              {reviews.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-500">Chưa có đánh giá nào được hiển thị.</p>
              )}
            </>
          )}
        </div>
      </section>

      
    </div>
  );
};

export default HomePage;