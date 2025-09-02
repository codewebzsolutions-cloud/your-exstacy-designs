import { Heart, Leaf, Users, Award, Target, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We use 100% organic cotton and eco-friendly manufacturing processes to minimize our environmental impact.',
    },
    {
      icon: Heart,
      title: 'Quality First',
      description: 'Every t-shirt is crafted with attention to detail, ensuring comfort and durability that lasts.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in building a community of conscious consumers who value both style and sustainability.',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Supporting fair trade practices and ethical manufacturing across our global supply chain.',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '100K+', label: 'T-Shirts Sold' },
    { number: '5', label: 'Years in Business' },
    { number: '99%', label: 'Customer Satisfaction' },
  ];

  const timeline = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'TeeStore was founded with a simple mission: create comfortable, sustainable t-shirts for everyone.',
    },
    {
      year: '2021',
      title: 'Going Organic',
      description: 'We transitioned to 100% organic cotton, becoming a certified sustainable fashion brand.',
    },
    {
      year: '2022',
      title: 'Community Growth',
      description: 'Reached 10,000 customers and launched our community-driven design program.',
    },
    {
      year: '2023',
      title: 'Global Expansion',
      description: 'Expanded internationally while maintaining our commitment to ethical manufacturing.',
    },
    {
      year: '2024',
      title: 'Innovation Focus',
      description: 'Launched new sustainable fabric technologies and carbon-neutral shipping.',
    },
    {
      year: '2025',
      title: 'Future Vision',
      description: 'Continuing to lead in sustainable fashion while expanding our product line.',
    },
  ];

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="w-fit">
                  Our Story
                </Badge>
                <h1 className="text-4xl md:text-6xl font-medium tracking-tight">
                  Crafting
                  <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                    Sustainable Style
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  Since 2020, we've been on a mission to create premium t-shirts that don't compromise 
                  on comfort, style, or our planet's future. Every piece tells a story of conscious craftsmanship.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1586689311267-e88bb0509995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGZhc2hpb24lMjB0ZXh0aWxlfGVufDF8fHx8MTc1NjgwMzI5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sustainable textile manufacturing"
                className="relative z-10 w-full h-[500px] object-cover rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-6 space-y-2">
                <div className="text-3xl font-medium text-primary">{stat.number}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Values Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-medium tracking-tight">Our Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything we do is guided by these core principles that shape our brand and community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-colors">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-medium text-xl">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mission Statement */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardContent className="p-12 text-center space-y-6">
            <Target className="h-12 w-12 text-primary mx-auto" />
            <h2 className="text-3xl font-medium tracking-tight">Our Mission</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              To create exceptional t-shirts that combine timeless design, superior comfort, and 
              environmental responsibility. We believe that great style shouldn't come at the cost 
              of our planet's future, and every purchase should make you feel good inside and out.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-medium tracking-tight">Our Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From a small startup to a sustainable fashion leader, here's how we've grown together.
          </p>
        </div>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="flex gap-8 items-start">
              <div className="flex-shrink-0 w-20 text-right">
                <Badge variant="outline" className="font-medium">
                  {item.year}
                </Badge>
              </div>
              <div className="relative flex-shrink-0">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                {index < timeline.length - 1 && (
                  <div className="absolute left-1.5 top-3 w-px h-16 bg-border"></div>
                )}
              </div>
              <div className="space-y-2 pb-8">
                <h3 className="font-medium text-lg">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-medium tracking-tight">Meet Our Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The passionate people behind TeeStore, working every day to bring you better t-shirts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-8 space-y-4">
                <h3 className="font-medium text-xl">Small but Mighty</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our team of 12 passionate individuals brings together expertise in design, 
                  sustainability, and customer experience. We're a close-knit group that believes 
                  in the power of conscious fashion to make a positive impact.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-8 space-y-4">
                <h3 className="font-medium text-xl">Global Perspective</h3>
                <p className="text-muted-foreground leading-relaxed">
                  While we're based in California, our team works with partners around the world 
                  to ensure ethical manufacturing, sustainable materials, and fair labor practices 
                  across our entire supply chain.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya3NwYWNlJTIwb2ZmaWNlfGVufDF8fHx8MTc1NjgwMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Team workspace"
              className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-12 text-center space-y-8">
            <div className="flex justify-center">
              <Award className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-3xl font-medium tracking-tight">Recognition</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h4 className="font-medium">Sustainable Fashion Award</h4>
                <p className="text-sm text-muted-foreground">Green Fashion Council, 2024</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Best Organic Cotton Use</h4>
                <p className="text-sm text-muted-foreground">Textile Innovation Awards, 2023</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">Customer Choice Award</h4>
                <p className="text-sm text-muted-foreground">Fashion Retail Awards, 2023</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}