import type { ActorRefFrom } from 'xstate'
import type { notificationsMachine } from '@/machines/notificationsMachine'

export type NotificationsActorRef = ActorRefFrom<typeof notificationsMachine>
