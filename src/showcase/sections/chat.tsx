import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@/components/ui/message"
import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"
import {
  Attachment,
  AttachmentActions,
  AttachmentAction,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Marker, MarkerContent } from "@/components/ui/marker"
import { Badge } from "@/components/ui/badge"
import { DownloadIcon, FileTextIcon } from "lucide-react"

const conversation = [
  { id: 1, from: "sindico", text: "Bom dia! O boleto de agosto já está disponível." },
  { id: 2, from: "morador", text: "Obrigada! Vou verificar por aqui mesmo." },
  { id: 3, from: "sindico", text: "Qualquer dúvida sobre o valor, me chama." },
]

export function ChatSection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Conversa com morador</CardTitle>
          <CardDescription>
            Message, Bubble e MessageScroller compostos para uma thread real.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MessageScrollerProvider autoScroll>
            <MessageScroller className="h-72 rounded-lg border">
              <MessageScrollerViewport>
                <MessageScrollerContent className="p-4">
                  <Marker variant="separator">
                    <MarkerContent>Hoje</MarkerContent>
                  </Marker>
                  {conversation.map((message) => {
                    const isSindico = message.from === "sindico"
                    return (
                      <MessageScrollerItem key={message.id}>
                        <Message align={isSindico ? "end" : "start"}>
                          <MessageAvatar>
                            <Avatar size="sm">
                              <AvatarFallback>
                                {isSindico ? "SI" : "MA"}
                              </AvatarFallback>
                            </Avatar>
                          </MessageAvatar>
                          <MessageContent>
                            <MessageHeader>
                              {isSindico ? "Síndico" : "Marina Alves"}
                            </MessageHeader>
                            <Bubble
                              align={isSindico ? "end" : "start"}
                              variant={isSindico ? "default" : "secondary"}
                            >
                              <BubbleContent>{message.text}</BubbleContent>
                              {message.id === 1 && (
                                <BubbleReactions side="bottom" align="end">
                                  <Badge variant="secondary">👍 1</Badge>
                                </BubbleReactions>
                              )}
                            </Bubble>
                            <MessageFooter>09:1{message.id}</MessageFooter>
                          </MessageContent>
                        </Message>
                      </MessageScrollerItem>
                    )
                  })}
                </MessageScrollerContent>
              </MessageScrollerViewport>
              <MessageScrollerButton />
            </MessageScroller>
          </MessageScrollerProvider>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Anexos</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Attachment state="done">
            <AttachmentMedia variant="icon">
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>boleto-agosto.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 180 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Baixar">
                <DownloadIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment state="uploading">
            <AttachmentMedia variant="icon">
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>ata-assembleia.pdf</AttachmentTitle>
              <AttachmentDescription>Enviando…</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </CardContent>
      </Card>
    </div>
  )
}
