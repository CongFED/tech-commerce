import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { news } from '@/data/products';

export default function News() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 bg-navy-light">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Tin tức & Bài viết
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Cập nhật <span className="text-gradient-gold">tin tức</span> mới nhất
            </h1>
            <p className="text-lg text-muted-foreground">
              Khám phá những xu hướng mới nhất trong lĩnh vực năng lượng và thiết bị công nghiệp.
            </p>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/news/${article.slug}`} className="block">
                  <div className="rounded-2xl overflow-hidden gradient-card border border-border/30 shadow-card hover:shadow-elevated transition-all duration-300">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4 px-3 py-1 glass rounded-full text-sm font-medium text-primary">
                        {article.category}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(article.date).toLocaleDateString('vi-VN')}
                        </span>
                        <span className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {article.author}
                        </span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-muted-foreground line-clamp-3 mb-4">
                        {article.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                        Đọc thêm <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
