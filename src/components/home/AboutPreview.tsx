import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  'Sản phẩm chính hãng, bảo hành dài hạn',
  'Đội ngũ kỹ thuật chuyên nghiệp',
  'Hỗ trợ tư vấn 24/7',
  'Giao hàng toàn quốc',
  'Giá cả cạnh tranh nhất thị trường',
  'Cam kết chất lượng sản phẩm',
];

export function AboutPreview() {
  return (
    <section className="py-24 bg-navy-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800&q=80"
                alt="Nhà máy công nghiệp"
                className="rounded-2xl shadow-elevated w-full h-[500px] object-cover"
              />
              
              {/* Experience badge */}
              <div className="absolute -bottom-6 -right-6 gradient-gold p-8 rounded-2xl shadow-gold">
                <div className="text-center">
                  <div className="font-serif text-4xl font-bold text-navy">10+</div>
                  <div className="text-sm font-medium text-navy">Năm kinh nghiệm</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Về chúng tôi
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
              Đối tác tin cậy trong <span className="text-gradient-gold">giải pháp năng lượng</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Với hơn 10 năm kinh nghiệm trong ngành, EnergyTech tự hào là đơn vị tiên phong 
              cung cấp các giải pháp năng lượng toàn diện tại Việt Nam. Chúng tôi cam kết mang 
              đến những sản phẩm chất lượng cao nhất với dịch vụ chuyên nghiệp.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground/80">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/about">
              <Button variant="hero" size="lg">
                Tìm hiểu thêm
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
