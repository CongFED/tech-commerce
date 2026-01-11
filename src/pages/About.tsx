import { motion } from 'framer-motion';
import { CheckCircle, Users, Award, Building, Target, Lightbulb } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';

const stats = [
  { icon: Building, value: '10+', label: 'Năm kinh nghiệm' },
  { icon: Users, value: '500+', label: 'Khách hàng' },
  { icon: Award, value: '50+', label: 'Dự án lớn' },
  { icon: Target, value: '98%', label: 'Khách hài lòng' },
];

const values = [
  {
    icon: Lightbulb,
    title: 'Đổi mới sáng tạo',
    description: 'Không ngừng cập nhật và áp dụng công nghệ tiên tiến nhất trong lĩnh vực năng lượng.',
  },
  {
    icon: Award,
    title: 'Chất lượng hàng đầu',
    description: 'Cam kết cung cấp sản phẩm chính hãng với chất lượng cao nhất, đạt các tiêu chuẩn quốc tế.',
  },
  {
    icon: Users,
    title: 'Khách hàng là trọng tâm',
    description: 'Luôn lắng nghe và đặt lợi ích khách hàng lên hàng đầu trong mọi hoạt động.',
  },
  {
    icon: Target,
    title: 'Phát triển bền vững',
    description: 'Hướng tới các giải pháp năng lượng xanh, góp phần bảo vệ môi trường.',
  },
];

const team = [
  {
    name: 'Nguyễn Văn A',
    role: 'Giám đốc điều hành',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    name: 'Trần Thị B',
    role: 'Giám đốc kỹ thuật',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    name: 'Lê Văn C',
    role: 'Trưởng phòng kinh doanh',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'Phạm Thị D',
    role: 'Giám đốc vận hành',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-navy-light overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Về chúng tôi
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Đối tác tin cậy trong <span className="text-gradient-gold">giải pháp năng lượng</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              EnergyTech là đơn vị tiên phong trong lĩnh vực cung cấp thiết bị công nghiệp và giải pháp năng lượng tại Việt Nam.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl gradient-card border border-border/30"
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <div className="font-serif text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-navy-light">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebb6122?w=800&q=80"
                alt="Về EnergyTech"
                className="rounded-2xl shadow-elevated w-full h-[500px] object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Câu chuyện của <span className="text-gradient-gold">EnergyTech</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Được thành lập từ năm 2014, EnergyTech khởi đầu với đam mê mang đến những giải pháp năng lượng tiên tiến cho thị trường Việt Nam.
                </p>
                <p>
                  Qua hơn 10 năm phát triển, chúng tôi đã trở thành đối tác tin cậy của hàng trăm doanh nghiệp và hộ gia đình trong việc triển khai các hệ thống năng lượng mặt trời, lưu trữ năng lượng và thiết bị công nghiệp.
                </p>
                <p>
                  Với đội ngũ kỹ sư giàu kinh nghiệm và mạng lưới đối tác quốc tế, EnergyTech cam kết mang đến những sản phẩm chất lượng cao nhất với dịch vụ chuyên nghiệp.
                </p>
              </div>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {['Sản phẩm chính hãng', 'Đội ngũ chuyên nghiệp', 'Hỗ trợ 24/7', 'Bảo hành dài hạn'].map(
                  (item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Giá trị cốt lõi
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Những giá trị <span className="text-gradient-gold">định hướng</span> chúng tôi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl gradient-card border border-border/30 text-center"
              >
                <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-navy" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-navy-light">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Đội ngũ lãnh đạo
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Gặp gỡ <span className="text-gradient-gold">đội ngũ</span> của chúng tôi
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative rounded-2xl overflow-hidden mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
