/**
 * Chinese locale fragment registry.
 *
 * The base Chinese dictionary lives in `zh.ts`. Batches of translations that
 * build out incrementally land in their own fragment files
 * (`zh-frag-*.ts`) and are merged in here, in import order. A later fragment
 * wins on a duplicate key, so keep keys unique across fragments.
 */
import { zhFragSettings } from "./zh-frag-settings";
import { zhFragPanels } from "./zh-frag-panels";
import { zhFragChrome } from "./zh-frag-chrome";
import { zhFragIntegrations } from "./zh-frag-integrations";
import { zhFragViews } from "./zh-frag-views";
import { zhFragArtifacts } from "./zh-frag-artifacts";
import { zhFragFlow } from "./zh-frag-flow";
import { zhFragMission } from "./zh-frag-mission";
import { zhFragApp } from "./zh-frag-app";
import { zhFragOnboarding } from "./zh-frag-onboarding";
import { zhFragMc } from "./zh-frag-mc";
import { zhFragBuild } from "./zh-frag-build";
import { zhFragMisc } from "./zh-frag-misc";
import { zhFragScreens } from "./zh-frag-screens";

type LocaleMessages = Record<string, string>;

const zhFragments: readonly LocaleMessages[] = [
  zhFragSettings,
  zhFragPanels,
  zhFragChrome,
  zhFragIntegrations,
  zhFragViews,
  zhFragArtifacts,
  zhFragFlow,
  zhFragMission,
  zhFragApp,
  zhFragOnboarding,
  zhFragMc,
  zhFragBuild,
  zhFragMisc,
  zhFragScreens,
];

export const zhFragmentsMerged: LocaleMessages = Object.assign({}, ...zhFragments);
