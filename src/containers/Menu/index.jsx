import { useEffect, useState } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { CardProduct } from '../../components/CardProduct';
import { useUser } from '../../hooks/UserContext';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';
import {
    BannerMenu,
    CategoryButton,
    CategoryMenu,
    Container,
    ProductsContainer,
} from './styles';

export function Menu() {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    const { userInfo } = useUser();
    const navigate = useNavigate();

    const { search } = useLocation();

    const queryParams = new URLSearchParams(search);

    const showButtonBack = queryParams.get('categoria');

    const [activeCategory, setActiveCategory] = useState(() => {
        const categoryId = +queryParams.get('categoria');

        if (categoryId) {
            return categoryId;
        }
        return 0;
    });

    useEffect(() => {
        let isCurrentRequest = true;

        async function loadMenu() {
            setCategories([]);
            setProducts([]);

            try {
                const [{ data: categoriesData }, { data: productsData }] =
                    await Promise.all([
                        api.get('/categories'),
                        api.get('/products'),
                    ]);

                if (!isCurrentRequest) return;

                setCategories([{ id: 0, name: 'Todas' }, ...categoriesData]);
                setProducts(
                    productsData
                        .filter((product) => product)
                        .map((product) => ({
                            currencyValue: formatPrice(product.price),
                            ...product,
                        })),
                );
            } catch (error) {
                if (!isCurrentRequest) return;

                if (error.response?.status === 401) {
                    toast.error('Sua sessão expirou. Faça login novamente.');
                    return;
                }

                toast.error('Não foi possível carregar o cardápio.');
            }
        }

        loadMenu();

        return () => {
            isCurrentRequest = false;
        };
    }, [userInfo.token]);

    const filteredProducts =
        activeCategory === 0
            ? products
            : products.filter(
                  (product) => product.category_id === activeCategory,
              );

    return (
        <Container>
            <BannerMenu>
                {showButtonBack && (
                    <button
                        onClick={() =>
                            setTimeout(() => {
                                navigate(
                                    {
                                        pathname: '/',
                                        search: '',
                                    },
                                    {
                                        replace: true,
                                    },
                                );
                            }, 700)
                        }
                    >
                        Voltar
                    </button>
                )}
                <h1>
                    O MELHOR
                    <br />
                    HAMBÚRGUER
                    <br />
                    ESTÁ AQUI!
                    <span>Esse cardápio está irresistível!</span>
                </h1>
            </BannerMenu>

            <CategoryMenu>
                {categories.map((category) => (
                    <CategoryButton
                        key={category.id}
                        $isActiveCategory={category.id === activeCategory}
                        onClick={() => {
                            navigate(
                                {
                                    pathname: '/cardapio',
                                    search: `?categoria=${category.id}`,
                                },
                                {
                                    replace: true,
                                },
                            );
                            setActiveCategory(category.id);
                        }}
                    >
                        {category.name}
                    </CategoryButton>
                ))}
            </CategoryMenu>

            <ProductsContainer>
                {filteredProducts.map((product) => (
                    <CardProduct product={product} key={product.id} />
                ))}
            </ProductsContainer>
        </Container>
    );
}
