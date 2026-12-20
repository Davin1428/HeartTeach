import { Route, Routes } from 'react-router'
import { AppShell } from './components/AppShell'
import {
  CONVERSATION_STUDIO,
  GROWTH_JOURNEY,
  MINISTRY_SPACE,
  PUT_IT_INTO_WORDS,
  SCRIPTURE_CONNECTIONS,
  SCRIPTURE_RECALL,
} from './config/features'
import { ConversationStudioScreen } from './screens/ConversationStudioScreen'
import { GrowthJourneyScreen } from './screens/GrowthJourneyScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LearnScreen } from './screens/LearnScreen'
import { MinistrySpaceScreen } from './screens/MinistrySpaceScreen'
import { MoreScreen } from './screens/MoreScreen'
import { NotFoundScreen } from './screens/NotFoundScreen'
import { PutItIntoWordsScreen } from './screens/PutItIntoWordsScreen'
import { ScriptureConnectionsScreen } from './screens/ScriptureConnectionsScreen'
import { ScriptureRecallScreen } from './screens/ScriptureRecallScreen'
import { TopicDetailScreen } from './screens/TopicDetailScreen'

/** All app routes. The router itself is chosen in main.tsx (or tests). */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomeScreen />} />
        <Route path="learn" element={<LearnScreen />} />
        <Route path={CONVERSATION_STUDIO.path} element={<ConversationStudioScreen />} />
        <Route path={SCRIPTURE_CONNECTIONS.path} element={<ScriptureConnectionsScreen />} />
        <Route
          path={`${SCRIPTURE_CONNECTIONS.path}/:topicId`}
          element={<TopicDetailScreen />}
        />
        <Route path={SCRIPTURE_RECALL.path} element={<ScriptureRecallScreen />} />
        <Route path={PUT_IT_INTO_WORDS.path} element={<PutItIntoWordsScreen />} />
        <Route path={MINISTRY_SPACE.path} element={<MinistrySpaceScreen />} />
        <Route path={GROWTH_JOURNEY.path} element={<GrowthJourneyScreen />} />
        <Route path="more" element={<MoreScreen />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Route>
    </Routes>
  )
}
