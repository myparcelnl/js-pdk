import './assets/css/icons.css';
import './assets/css/tailwind.css';
import './assets/css/global.css';
import './assets/css/transitions.css';
import './assets/css/forms.css';
import {createApp} from 'vue';
import {type PdkEndpointResponse} from '@myparcel-dev/pdk-common';
import {FontAwesomeIcon} from '@myparcel-dev/pdk-admin-preset-fontawesome';
import {
  DefaultButtonGroup,
  DefaultCheckboxGroup,
  DefaultCheckboxInput,
  DefaultCodeEditor,
  DefaultCol,
  DefaultCurrencyInput,
  DefaultDropOffInput,
  DefaultHeading,
  DefaultLink,
  DefaultLoader,
  DefaultMultiSelectInput,
  DefaultNumberInput,
  DefaultRadioGroup,
  DefaultRadioInput,
  DefaultShippingMethodsInput,
  DefaultTableCol,
  DefaultTableRow,
  DefaultTextArea,
  DefaultTimeInput,
} from '@myparcel-dev/pdk-admin-preset-default';
import {
  AdminContextKey,
  BackendEndpoint,
  type BackendEndpointDefinition,
  createPdkAdminPlugin,
  LogLevel,
} from '@myparcel-dev/pdk-admin';
import {fetchFromApi} from './utils';
import {createRouterInstance} from './router';
import {
  DemoBadge,
  DemoBox,
  DemoButton,
  DemoDropdownButton,
  DemoFormGroup,
  DemoImage,
  DemoModal,
  DemoNotification,
  DemoPluginSettingsWrapper,
  DemoRow,
  DemoSelectInput,
  DemoTable,
  DemoTabNavButton,
  DemoTextInput,
  DemoToggleInput,
  DemoTriStateInput,
} from './components';
import App from './App.vue';

const fetchContext = async <A extends AdminContextKey>(context: A) => {
  return fetchFromApi<[PdkEndpointResponse<BackendEndpoint.FetchContext, BackendEndpointDefinition>]>(
    `pdk?action=${BackendEndpoint.FetchContext}&context=${context}`,
  );
};

void (async () => {
  // todo allow global context to be loaded dynamically
  const globalContextPromise = fetchContext(AdminContextKey.Global);
  // todo allow dynamic context to be loaded dynamically (hehe)
  const dynamicContextPromise = fetchContext(AdminContextKey.Dynamic);
  // todo allow plugin settings view context to be loaded dynamically
  const pluginSettingsViewContextPromise = fetchContext(AdminContextKey.PluginSettingsView);
  // todo allow product settings view context to be loaded dynamically
  const productSettingsViewContextPromise = fetchContext(AdminContextKey.ProductSettingsView);

  const app = createApp(App);

  app.use(createRouterInstance());

  const [globalContext, dynamicContext, pluginSettingsViewContext, productSettingsViewContext] = await Promise.all([
    globalContextPromise,
    dynamicContextPromise,
    pluginSettingsViewContextPromise,
    productSettingsViewContextPromise,
  ]);

  const pdkAdminPlugin = createPdkAdminPlugin(
    {
      logLevel: LogLevel.Debug,
      cssUtilities: {
        animationLoading: 'animate-pulse',
        animationSpin: 'animate-spin',
        cursorDefault: 'cursor-default',
        cursorPointer: 'cursor-pointer',
        displayFlex: 'flex',
        flexGrow: 'flex-grow',
        marginLAuto: 'ml-auto',
        marginYAuto: 'my-auto',
        textCenter: 'text-center',
        textColorError: 'text-red-600',
        textColorSuccess: 'text-green-600',
        whitespaceNoWrap: 'whitespace-nowrap',
        visuallyHidden: 'sr-only',
      },
      components: {
        PdkBadge: DemoBadge,
        PdkBox: DemoBox,
        PdkButton: DemoButton,
        PdkButtonGroup: DefaultButtonGroup,
        PdkCheckboxGroup: DefaultCheckboxGroup,
        PdkCheckboxInput: DefaultCheckboxInput,
        PdkCodeEditor: DefaultCodeEditor,
        PdkCol: DefaultCol,
        PdkCurrencyInput: DefaultCurrencyInput,
        PdkDropOffInput: DefaultDropOffInput,
        PdkDropdownButton: DemoDropdownButton,
        PdkFormGroup: DemoFormGroup,
        PdkHeading: DefaultHeading,
        PdkIcon: FontAwesomeIcon,
        PdkImage: DemoImage,
        PdkLink: DefaultLink,
        PdkLoader: DefaultLoader,
        PdkModal: DemoModal,
        PdkMultiSelectInput: DefaultMultiSelectInput,
        PdkNotification: DemoNotification,
        PdkNumberInput: DefaultNumberInput,
        PdkPluginSettingsWrapper: DemoPluginSettingsWrapper,
        PdkRadioGroup: DefaultRadioGroup,
        PdkRadioInput: DefaultRadioInput,
        PdkRow: DemoRow,
        PdkSelectInput: DemoSelectInput,
        PdkShippingMethodsInput: DefaultShippingMethodsInput,
        PdkTabNavButton: DemoTabNavButton,
        PdkTable: DemoTable,
        PdkTableCol: DefaultTableCol,
        PdkTableRow: DefaultTableRow,
        PdkTextArea: DefaultTextArea,
        PdkTextInput: DemoTextInput,
        PdkTimeInput: DefaultTimeInput,
        PdkToggleInput: DemoToggleInput,
        PdkTriStateInput: DemoTriStateInput,
      },
      transitions: {
        modal: 'slide-up',
        modalBackdrop: 'fade',
        notification: 'slide-up',
        shipmentBox: 'slide-up',
        shipmentRow: 'slide-up',
        tabNavigation: 'slide-up',
        tableRow: 'slide-up',
      },
    },
    {
      [AdminContextKey.Global]: globalContext.data.context[0][AdminContextKey.Global],
      [AdminContextKey.Dynamic]: dynamicContext.data.context[0][AdminContextKey.Dynamic],
      [AdminContextKey.PluginSettingsView]:
        pluginSettingsViewContext.data.context[0][AdminContextKey.PluginSettingsView],
      [AdminContextKey.ProductSettingsView]:
        productSettingsViewContext.data.context[0][AdminContextKey.ProductSettingsView],
    },
  );

  app.use(pdkAdminPlugin);

  app.mount('#app');
})();
