import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";
const testimonials = [
  {
    id: 1,
    name: "Alex Johnson",
    rating: 5,
    review:
      "The Greek salad was absolutely incredible! Fresh ingredients and perfect seasoning. Little Lemon has become our family's favorite spot.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Sarah Miller",
    rating: 4.5,
    review:
      "Wonderful atmosphere and delicious food. The bruschetta reminded me of my trip to Italy. Will definitely come back!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Michael Chen",
    rating: 5,
    review:
      "Best Mediterranean food in Chicago! The lemon dessert was the perfect ending to an amazing meal. Service was exceptional.",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    id: 4,
    name: "Emily Wilson",
    rating: 4,
    review:
      "Consistently great food and friendly staff. Their attention to dietary restrictions is much appreciated. Highly recommend!",
    avatar: "https://randomuser.me/api/portraits/women/63.jpg",
  },
];
export const Testimonials = () => {
  const StarRating = ({ rating }) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }

    return <div className="flex">{stars}</div>;
  };

  return (
    <section id="testimonials" className="py-16 bg-primary-100">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {testimonial.name}
                  </h3>
                  <StarRating rating={testimonial.rating} />
                </div>
              </div>
              <p className="text-gray-600 italic">"{testimonial.review}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
