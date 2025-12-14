import { Text, View } from '@/components/Themed';
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';
import { ActivityWalletItemInterface } from '@/interfaces/Boots/interfaces';

const styles = StyleSheet.create({
  emptyBackgroundColor: {
    backgroundColor: "transparent",
  },
  warp: {
    flex: 1,
    paddingHorizontal: 20,
    position: "relative"
  },
  header: {
    display: 'flex',
    flexDirection: "row",
    justifyContent: 'space-between',
    alignContent: 'center',
    position: "fixed",
    top: 0,
    left: 0,
    backgroundColor: "#FFF",
    paddingVertical: 20,
  },
  headerLabel: {
    fontSize: 20,
  },
  headerIcon: {
    width: 20,
    height: 20,
    backgroundColor: "#F00",
  },
  LinkWalletWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    flexDirection: "row"
  },
  LinkWalletContentTipsText: {
    color: "#666",
    fontSize: 24
  },
  LinkWalletContentLabelText: {
    color: "#333",
    fontSize: 35,
    fontWeight: 600,
  },
  LinkWalletButton: {
    width: 120,
    height: 40,
    borderRadius: 24,
    backgroundColor: "#F3F3F3",
    fontWeight: 400
  },
  ActivityModuleWrap: {
    height: 400,
    backgroundColor: "#DCEA42",
    borderRadius: 25,
    position: "relative",
    color: "#FFF",
    display: "flex",
    justifyContent: "flex-end",
  },
  ActivityModuleIcon: {
    position: "absolute",
    top: 40,
    left: '50%',
    transform: "translate(-50%)",
    width: 140,
    height: 140,
    borderRadius: 20,
    backgroundColor: "#000"
  },
  ActivityModuleTips: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "transparent",
  },
  ActivityModuleText: {
    fontSize: 20,
    color: "#FFF",
  },
  ActivityModuleLabel: {
    color: "#FFF",
    fontSize: 30,
    fontWeight: 'bold',
  },
  ActivityModuleFoot: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    backgroundColor: "#343F1D",
  },
  ActivityModuleFootIcon: {
    width: 60,
    height: 60,
    borderRadius: 10
  },
  ActivityModuleFootInfo: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: "row",
    backgroundColor: "transparent",
  },
  ActivituModuleButton: {
    width: 80,
    height: 32,
    backgroundColor: "#FFF",
    borderRadius: 20,
  },
  ActivityModuleFootTextWrap: {
    display: "flex",
    paddingLeft: 10,
    backgroundColor: "transparent",
  },
  ActivityModuleFootText: {
    color: "#FFF",
    fontSize: 16
  },
  ActivityModuleGiftList: {
    marginBottom: 100,
  },
  ActivityWalletItemWrap: {
    backgroundColor: "#F3F3F3",
    marginTop: 20,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  ActivityWalletItemHeader: {
    backgroundColor: "transparent",
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 20,
  },
  ActivityWalletItemHeaderLabel: {
    fontSize: 26,
    fontWeight: 600
  },
  ActivityWalletItemHeaderContent: {
    color: "#666"
  },
  ActivityWalletItemRightArrow: {
    width: 20,
    height: 20,
    backgroundColor: "#F00",
  },
  ActivityWalletGiftItem: {
    backgroundColor: "transparent",
    paddingBottom: 20,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    flexDirection: "row"
  },
  ActivityWalletGiftItemImg: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 10,
  },
  ActivityWalletGiftItemName: {
    fontSize: 24
  },
  ActivityWalletGiftItemOther: {
    color: "#666",
    fontSize: 16,
  },
  ActivityWalletGiftItemLabel: {
    display: 'flex',
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 6
  },
  ActivityWalletGiftItemTag: {
    marginLeft: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: "#D3E8A5",
  },
  ActivityWalletGiftItemTagText: {
    fontSize: 12,
    color: "#56843E"
  }
})

const HeaderComponent = () => {
  return <View style={styles.header}>
    <Text style={styles.headerLabel}>Boost</Text>
    <View style={styles.headerIcon}></View>
  </View>
}

const LinkWalletComponent = () => {
  return <View style={styles.LinkWalletWrap}>
    <View>
      <Text style={styles.LinkWalletContentTipsText}>进行交易</Text>
      <Text style={styles.LinkWalletContentLabelText}>赚取奖励</Text>
    </View>
    <Button style={styles.LinkWalletButton}>
      <Text>连接钱包</Text>
    </Button>
  </View>
}

const ActivityModuleComponent = () => {
  return <View style={styles.ActivityModuleWrap}>
    <View style={styles.ActivityModuleIcon}></View>
    <View style={styles.emptyBackgroundColor}>
      <View style={styles.ActivityModuleTips}>
        <Text style={styles.ActivityModuleText}>X Campaign</Text>
        <Text style={styles.ActivityModuleLabel}>瓜分总计 20M RLS</Text>
      </View>
      <View style={styles.ActivityModuleFoot}>
        <View style={styles.ActivityModuleFootInfo}>
          <View style={styles.ActivityModuleFootIcon}></View>
          <View style={styles.ActivityModuleFootTextWrap}>
            <Text style={styles.ActivityModuleFootText}>RLS</Text>
            <Text style={styles.ActivityModuleFootText}>进行中：5天4时</Text>
          </View>
        </View>
        <Button style={styles.ActivituModuleButton}>
          <Text>参与</Text>
        </Button>
      </View>
    </View>
  </View>
}

const ActivityWalletItem = (props: ActivityWalletItemInterface) => {
  const { label, content, giftList } = props
  return <View style={styles.ActivityWalletItemWrap}>
    <View style={styles.ActivityWalletItemHeader}>
      <View style={styles.emptyBackgroundColor}>
        <Text style={styles.ActivityWalletItemHeaderLabel}>{label}</Text>
        <Text style={styles.ActivityWalletItemHeaderContent}>{content}</Text>
      </View>
      <View style={styles.ActivityWalletItemRightArrow}></View>
    </View>
    <View style={styles.emptyBackgroundColor}>
      {giftList.map(gift => <View style={styles.ActivityWalletGiftItem} key={gift.id}>
        <View style={styles.ActivityWalletGiftItemImg}></View>
        <View style={styles.emptyBackgroundColor}>
          <View style={[styles.emptyBackgroundColor, styles.ActivityWalletGiftItemLabel]}>
            <Text style={styles.ActivityWalletGiftItemName}>{gift.name}</Text>
            {gift.status === 1 && <View style={styles.ActivityWalletGiftItemTag}><Text style={styles.ActivityWalletGiftItemTagText}>领奖中</Text></View>}
          </View>
          <Text style={styles.ActivityWalletGiftItemOther}>{gift.price}·{gift.endTime}</Text>
        </View>
      </View>)}
    </View>
  </View>
}

export default function BoostComponent() {
  const [list] = useState<ActivityWalletItemInterface[]>([
    {
      id: 1,
      label: "X Launch",
      content: "参与XLaunch，抢先赚新币",
      giftList: [
        {
          id: 1,
          name: "SentismAl",
          price: "500K USDT",
          endTime: "12天5时", // 此处应该是时间戳，前端自己处理
          status: 1,
        },
        {
          id: 2,
          name: "BeatSwap",
          price: "6M BTX",
          endTime: "12天5时", // 此处应该是时间戳，前端自己处理
          status: 1,
        },
        {
          id: 3,
          name: "Midnight",
          price: "120M NIGHT",
          endTime: "11天3时", // 此处应该是时间戳，前端自己处理
          status: 1,
        },
      ]
    },
    {
      id: 2,
      label: "X Campaign",
      content: "参与活动，赢取丰厚奖励",
      giftList: [
        {
          id: 4,
          name: "RLS",
          price: "20M RLS",
          endTime: "5天3时", // 此处应该是时间戳，前端自己处理
          status: 0,
        },
        {
          id: 5,
          name: "AT",
          price: "400K USDC",
          endTime: "已结束", // 此处应该是时间戳，前端自己处理
          status: 0,
        },
        {
          id: 6,
          name: "ENA",
          price: "2M ENA",
          endTime: "已结束", // 此处应该是时间戳，前端自己处理
          status: 0,
        },
      ]
    },
  ])
  return (
    <ScrollView>
      <View style={styles.warp}>
        <HeaderComponent />
        <LinkWalletComponent />
        <ActivityModuleComponent />
        <View style={styles.ActivityModuleGiftList}>
          {list.map((i: ActivityWalletItemInterface) => <ActivityWalletItem {...i} key={i.id} /> )}
        </View>
      </View>
    </ScrollView>
  )
}