import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  Dimensions, 
  ListRenderItemInfo,
  NativeSyntheticEvent,
  NativeScrollEvent
} from 'react-native';
import { Button, Card } from 'react-native-paper';

// --- 配置常量 ---
const { width: screenWidth } = Dimensions.get('window');

// *** 修改点 1.1: 设置卡片宽度等于屏幕宽度 ***
// 确保卡片是全屏展示，没有偏移
const ITEM_WIDTH = screenWidth; 
// 左右两边的留白现在设置为 0
const SPACING = 0; 

// --- 轮播图数据类型定义 ---
interface CarouselItem {
  id: string;
  title: string;
  reward: string;
}

// --- 示例数据 ---
const DATA: CarouselItem[] = [
  { id: '1', title: '赚取 10 万美元 AAVE', reward: '$GHO 奖励金' },
  { id: '2', title: '参与治理投票', reward: '赚取平台积分' },
  { id: '3', title: '质押您的 ETH', reward: '获取每日收益' },
];

// --- 1. 渲染卡片项 ---
const renderItem = ({ item }: ListRenderItemInfo<CarouselItem>) => (
  // *** 修改点 1.2: itemContainer 的宽度直接使用全屏宽度 ***
  <View style={[styles.itemContainer, { width: ITEM_WIDTH }]}>
    <Card style={[styles.card]}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.reward}>{item.reward}</Text>
        </View>
        <View style={styles.iconPlaceholder} />
      </Card.Content>
      <Card.Actions style={styles.cardActions}>
        <Button mode="contained" dark style={styles.actionButton}>
          质押
        </Button>
      </Card.Actions>
    </Card>
  </View>
);

// --- 2. 轮播图组件 ---
const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0); 
  const flatListRef = useRef<FlatList<CarouselItem>>(null);

  // 滚动事件处理函数：计算当前应该处于哪个索引
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    
    // 计算当前页索引：滚动距离 / 卡片宽度
    const newIndex = Math.round(scrollX / ITEM_WIDTH);
    setActiveIndex(newIndex);
  };
  
  const scrollTo = (index: number) => {
      flatListRef.current?.scrollToIndex({ index, animated: true });
      setActiveIndex(index);
  };

  // 渲染底部点状指示器
  const renderPagination = () => (
    <View style={styles.paginationContainer}>
      {DATA.map((_, index) => (
        // *** 修改点 2.1: 动态应用激活样式 ***
        <View
          key={index}
          style={[
            styles.dot,
            index === activeIndex ? styles.activeDot : styles.inactiveDot,
          ]}
          onTouchEnd={() => scrollTo(index)} 
        />
      ))}
    </View>
  );

  return (
    <View style={styles.carouselWrapper}>
      <FlatList
        ref={flatListRef}
        data={DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        horizontal 
        showsHorizontalScrollIndicator={false} 
        
        // *** 修改点 1.3: 关键的 FlatList 配置变更 ***
        snapToInterval={ITEM_WIDTH} // 滚动间隔仍为卡片宽度
        decelerationRate="fast" 
        snapToAlignment="start" // 对齐到开始，因为卡片是全屏的，居中对齐已无意义
        pagingEnabled // 启用分页

        // *** 修改点 1.4: 移除偏移和留白配置 ***
        contentOffset={{ x: 0, y: 0 }} // 移除 contentOffset
        contentContainerStyle={{ paddingHorizontal: 0 }} // 移除 paddingHorizontal

        onScroll={handleScroll}
        scrollEventThrottle={16} 
      />
      {renderPagination()}
    </View>
  );
};

// --- 3. 根组件和样式 ---
export const CustomCarousel = () => {
  return (
    <Carousel />
  );
}

const styles = StyleSheet.create({
  // Carousel 的样式
  carouselWrapper: {
    paddingVertical: 10,
    maxHeight: 200,
  },
  itemContainer: {
    // 宽度现在由 ITEM_WIDTH (全屏) 控制
    // justifyContent: 'center',
    // alignItems: 'center',
    paddingHorizontal: 0, // 移除卡片间距
  },
  card: {
    borderRadius: 15,
    // 确保卡片内容有一点内边距，不要贴边
    width: screenWidth - 40, // 例如：给左右各留 20dp 的间距
    height: 150,
    backgroundColor: "#F3F3F3",
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // paddingVertical: 15,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    // color: 'white',
    marginBottom: 5,
  },
  reward: {
    fontSize: 24,
    // color: '#D1FFD1',
    fontWeight: '600',
  },
  iconPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F00',
  },
  cardActions: {
    justifyContent: "flex-start"
  },
  actionButton: {
    backgroundColor: 'black',
    borderRadius: 50,
  },

  // 分页指示器样式
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#bbb', // 默认颜色
  },
  // *** 修改点 2.2: 激活点样式 ***
  activeDot: {
    width: 20, // 激活状态宽度变长
    backgroundColor: '#333', // 激活的点为深色
  },
  // *** 修改点 2.3: 非激活点样式 ***
  inactiveDot: {
    width: 8, // 非激活状态保持原宽度
    backgroundColor: '#bbb',
  },
});