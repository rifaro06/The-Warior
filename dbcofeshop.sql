-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Apr 19, 2026 at 10:26 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dbcofeshop`
--

-- --------------------------------------------------------

--
-- Table structure for table `carts`
--

CREATE TABLE `carts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `qty` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `nama` varchar(45) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `nama`, `created_at`, `updated_at`) VALUES
(1, 'Coffee', '2026-04-14 15:47:49', '2026-04-14 15:47:49'),
(2, 'Snack', '2026-04-14 15:47:49', '2026-04-19 05:25:30');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `total` int(11) DEFAULT NULL,
  `status` enum('pending','paid','cancel') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `total`, `status`, `created_at`, `updated_at`) VALUES
(1, 2, 65000, 'paid', '2026-04-14 15:57:43', '2026-04-14 15:57:43'),
(2, 3, 60000, 'pending', '2026-04-14 15:57:43', '2026-04-14 15:57:43'),
(3, 2, 30000, 'cancel', '2026-04-14 15:57:43', '2026-04-14 15:57:43');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `qty` int(11) DEFAULT NULL,
  `harga` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `metode` varchar(50) DEFAULT NULL,
  `status` enum('pending','success','failed') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `order_id`, `metode`, `status`, `created_at`) VALUES
(1, 1, 'QRIS', 'success', '2026-04-14 16:00:48'),
(2, 2, 'Cash', 'pending', '2026-04-14 16:00:48'),
(3, 3, 'Transfer Bank', 'failed', '2026-04-14 16:00:48');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `nama` varchar(45) DEFAULT NULL,
  `harga` int(11) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `category_id` int(11) DEFAULT NULL,
  `stok` int(11) DEFAULT NULL,
  `status` enum('tersedia','habis') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `nama`, `harga`, `deskripsi`, `category_id`, `stok`, `status`, `created_at`, `updated_at`) VALUES
(9, 'Irish Coffee (Non-Alcohol)', 35000, 'Kopi dengan aroma Irish cream dan whipped cream', 1, 20, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(10, 'Espresso Macchiato', 22000, 'Single shot espresso dengan sedikit foam susu', 1, 40, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(11, 'Piccolo Latte', 25000, 'Rasio susu lebih sedikit untuk rasa kopi lebih kuat', 1, 30, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(12, 'Flat White', 28000, 'Tekstur susu lebih halus dibandingkan latte', 1, 35, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(13, 'Cold Brew Lemon', 30000, 'Kopi dingin yang segar dengan irisan lemon asli', 1, 20, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(14, 'Bottled Latte 250ml', 25000, 'Kopi susu kemasan botol, siap minum', 1, 50, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(15, 'Pandan Coffee Latte', 28000, 'Kopi susu dengan sentuhan aroma pandan wangi', 1, 40, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(16, 'Dirty Matcha', 35000, 'Perpaduan matcha jepang dan espresso shot', 1, 25, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:22:47'),
(17, 'Chicken Wings BBQ', 32000, 'Sayap ayam panggang saus barbeque (6pcs)', 2, 20, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(18, 'Mozzarella Sticks', 28000, 'Stik keju goreng dengan tekstur mulur', 2, 25, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(19, 'Nachos Warrior', 35000, 'Keripik jagung dengan topping daging dan saus keju', 2, 15, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(20, 'Cinnamon Roll', 22000, 'Roti gulung kayu manis dengan icing sugar', 2, 10, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(21, 'Tuna Puff', 20000, 'Pastry renyah isi daging tuna pedas', 2, 15, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(22, 'Onion Rings', 18000, 'Bawang bombay goreng tepung krispi', 2, 40, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(23, 'Red Velvet Cake', 38000, 'Potongan kue red velvet dengan cream cheese', 2, 12, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(24, 'Roti Bakar Coklat Keju', 20000, 'Roti bakar klasik dengan topping melimpah', 2, 30, 'tersedia', '2026-04-19 05:22:47', '2026-04-19 05:25:35'),
(25, 'Caramel Macchiato', 32000, 'Kopi espresso dengan sirup caramel dan susu creamy', 1, 25, 'tersedia', '2026-04-19 05:56:34', '2026-04-19 05:56:34'),
(26, 'French Fries Truffle', 25000, 'Kentang goreng renyah dengan aroma minyak truffle dan taburan parmesan', 2, 30, 'tersedia', '2026-04-19 07:22:55', '2026-04-19 07:22:55');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `rating` int(11) DEFAULT NULL,
  `komentar` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nama` varchar(45) DEFAULT NULL,
  `email` varchar(45) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','user') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`, `role`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'admin@coffee.com', '123456', 'admin', '2026-04-14 15:46:14', '2026-04-14 15:46:14'),
(2, 'Aditia', 'adit@mail.com', '123456', 'user', '2026-04-14 15:46:14', '2026-04-14 15:46:14'),
(3, 'M Faqih', 'faqih@mail.com', '123456', 'user', '2026-04-14 15:46:14', '2026-04-14 15:46:14');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `category_id` (`category_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `carts`
--
ALTER TABLE `carts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `carts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `carts_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `products_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
