import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DrawerComponent from '../config/DrawerComponent';
import TermsofUseScreen from '../screens/TermsofUseScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import ClarificationTextScreen from '../screens/ClarificationTextScreen';
import KVKKScreen from '../screens/KVKKScreen';
import ResponsesScreen from '../screens/ResponsesScreen';
import MissedScreen from '../screens/MissedScreen';
import SurveyScreen from "../screens/SurveyScreen";

const Drawer = createDrawerNavigator();

const HomeDrawer = ({navigation}) => {
    return (
        <Drawer.Navigator
            drawerContent={props => <DrawerComponent {...props} />}
            initialRouteName="Home">
            <Drawer.Screen name="Güncel Anketlerim" component={HomeScreen} />
            <Drawer.Screen name="Cevapladıklarım" component={ResponsesScreen} />
            <Drawer.Screen name="Kaçırdıklarım" component={MissedScreen} />
            <Drawer.Screen name='Profil Ayarlarım' component={ProfileScreen} options={{ drawerItemStyle: { display: 'none' } }}/>
            <Drawer.Screen name="Kullanım Kuşulları" component={TermsofUseScreen} options={{ drawerItemStyle: { display: 'none' } }} />
            <Drawer.Screen name="Gizlilik Politikası" component={PrivacyPolicyScreen} options={{ drawerItemStyle: { display: 'none' } }} />
            <Drawer.Screen name="Aydınlatma Metni" component={ClarificationTextScreen} options={{ drawerItemStyle: { display: 'none' } }} />
            <Drawer.Screen name="Açık Rıza Metni (KVKK)" component={KVKKScreen} options={{ drawerItemStyle: { display: 'none' } }} />
            <Drawer.Screen name="Anket" component={SurveyScreen} options={{ drawerItemStyle: { display: 'none' } }} />
            
        </Drawer.Navigator>
    );
};
export default HomeDrawer;