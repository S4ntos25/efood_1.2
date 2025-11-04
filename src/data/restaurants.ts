export interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  image: string;
  description: string;
  products: Product[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  restaurantId: number;
}

export const restaurants: Restaurant[] = [
  {
    id: 1,
    name: "Burger Palace",
    cuisine: "Americana",
    rating: 4.9,
    image: "/images/burger-palace.svg",
    description: "Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!",
    products: [
      {
        id: 1,
        name: "Big Burger Classic",
        description: "Hambúrguer artesanal com carne bovina, queijo cheddar, alface, tomate e molho especial",
        price: 25.90,
        image: "/images/big-burger-classic.svg",
        restaurantId: 1
      },
      {
        id: 2,
        name: "Cheese Bacon Burger",
        description: "Delicioso hambúrguer com bacon crocante, queijo derretido e molho barbecue",
        price: 28.90,
        image: "/images/cheese-bacon-burger.svg",
        restaurantId: 1
      },
      {
        id: 3,
        name: "Batata Frita Especial",
        description: "Porção generosa de batatas fritas temperadas com ervas especiais",
        price: 15.90,
        image: "/images/batata-frita-especial.svg",
        restaurantId: 1
      }
    ]
  },
  {
    id: 2,
    name: "Pizza Italiana",
    cuisine: "Italiana",
    rating: 4.6,
    image: "/images/pizza-italiana.svg",
    description: "A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, pratos bem embalados, sabor inesquecível. Peça já!",
    products: [
      {
        id: 4,
        name: "Pizza Margherita Special",
        description: "Pizza tradicional com molho de tomate, mussarela de búfala, manjericão fresco e azeite",
        price: 32.90,
        image: "/images/pizza-margherita-special.svg",
        restaurantId: 2
      },
      {
        id: 5,
        name: "Pizza Pepperoni Special",
        description: "Pizza com molho de tomate, mussarela e generosas fatias de pepperoni",
        price: 35.90,
        image: "/images/pizza-pepperoni-special.svg",
        restaurantId: 2
      },
      {
        id: 6,
        name: "Pizza Quattro Formaggi Special",
        description: "Pizza com quatro tipos de queijo: mussarela, gorgonzola, parmesão e provolone",
        price: 38.90,
        image: "/images/pizza-quattro-formaggi-special.svg",
        restaurantId: 2
      }
    ]
  },
  {
    id: 3,
    name: "Sushi House",
    cuisine: "Japonesa",
    rating: 4.9,
    image: "/images/sushi-house.svg",
    description: "Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!",
    products: [
      {
        id: 7,
        name: "Combo Sashimi Special",
        description: "Seleção especial de sashimis frescos: salmão, atum e peixe branco",
        price: 45.90,
        image: "/images/combo-sashimi-special.svg",
        restaurantId: 3
      },
      {
        id: 8,
        name: "Combo Sushi Special",
        description: "Combinado com 20 peças variadas de sushi e sashimi",
        price: 52.90,
        image: "/images/combo-sushi-special.svg",
        restaurantId: 3
      },
      {
        id: 9,
        name: "Hot Roll Salmão Special",
        description: "Hot roll empanado com salmão, cream cheese e cebolinha",
        price: 28.90,
        image: "/images/hot-roll-salmao-special.svg",
        restaurantId: 3
      }
    ]
  },
  {
    id: 4,
    name: "Taco Mexicano",
    cuisine: "Mexicana",
    rating: 4.2,
    image: "/images/taco-mexicano.svg",
    description: "A comida mexicana que você ama, agora na sua casa! Do México para a sua mesa, os melhores pratos da culinária mexicana. Temperos autênticos, ingredientes frescos e sabor inesquecível. Peça já!",
    products: [
      {
        id: 10,
        name: "Tacos de Carne Special",
        description: "Três tacos com carne temperada, queijo, alface, tomate e molho picante",
        price: 22.90,
        image: "/images/tacos-carne-special.svg",
        restaurantId: 4
      },
      {
        id: 11,
        name: "Burrito Completo Special",
        description: "Burrito recheado com carne, feijão, arroz, queijo e guacamole",
        price: 26.90,
        image: "/images/burrito-completo-special.svg",
        restaurantId: 4
      },
      {
        id: 12,
        name: "Nachos Supreme Special",
        description: "Nachos crocantes com queijo derretido, jalapeños e molho especial",
        price: 18.90,
        image: "/images/nachos-supreme-special.svg",
        restaurantId: 4
      }
    ]
  }
];