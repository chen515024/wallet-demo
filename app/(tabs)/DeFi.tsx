import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { CustomCarousel } from '@/components/DeFi/Carousel'
import { EarnCoinItemInterface } from '@/interfaces/Defi/interfaces';

const styles = StyleSheet.create({
  pageContainer: {
    backgroundColor: "#FFF",
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  searchInputStyle: {
    backgroundColor: "#F3F3F3",
  },
  labelWarp: {
    fontSize: 24,
    fontWeight: 600,
  },
  earnCoinIcon: {
    width: 40,
    height: 40,
    backgroundColor: "#F00",
  },
  earnCoinName: {
    fontSize: 24,
  },
  earnCoinMinAmount: {
    fontSize: 24,
    color: "#2B660F",
  },
  earnCoinMaxAmount: {
    fontSize: 24,
    color: "#2B660F",
  },
  earnCoinUnit: {
    fontSize: 24,
    color: "#2B660F",
  },
})

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <Searchbar
      placeholder="搜索热门 DeFi 网络、协议或投资品"
      onChangeText={setSearchQuery}
      value={searchQuery}
      style={styles.searchInputStyle}
    />
  );
}

const LabelComponent = (props: { text: string }) => {
  return <View>
    <Text style={styles.labelWarp}>{props.text}</Text>
  </View>
}

const EarnCoin = () => {
  const [list] = useState<EarnCoinItemInterface[]>([
    {
      id: 1,
      name: "USDT",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDT",
    },
    {
      id: 2,
      name: "USDC",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDC",
    },
    {
      id: 3,
      name: "USDC",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDC",
    },
    {
      id: 4,
      name: "USDC",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDC",
    },
    {
      id: 5,
      name: "USDC",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDC",
    },
    {
      id: 6,
      name: "USDC",
      minAmount: 100,
      maxAmount: 1000000,
      unit: "USDC",
    },
  ])
  return <View>
    <LabelComponent text="存币赚息" />
    <View>
      {list.map(icon => <View key={icon.id}>
        <View style={styles.earnCoinIcon}></View>
        <Text style={styles.earnCoinName}>{icon.name}</Text>
        <View>
          <Text style={styles.earnCoinMinAmount}>{icon.minAmount}%</Text>
          {icon.minAmount !== icon.maxAmount && <Text style={styles.earnCoinMaxAmount}>~{icon.maxAmount}%</Text>}
          <Text style={styles.earnCoinUnit}>{icon.unit}</Text>
        </View>
      </View>)}
    </View>
  </View>
}

export default function DeFiComponent() {
  return <View style={styles.pageContainer}>
    <SearchComponent />
    <CustomCarousel />
    <EarnCoin />
  </View>
}
