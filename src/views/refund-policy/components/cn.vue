<template>
  <div class="main-content">
    <div class="header">
      <div class="title">退款政策</div>
      <div class="revise-date">最后修订日期：2025-12-10</div>
    </div>

    <div class="company">嗨行旅游服务有限公司（以下简称“我们”或“我方”）</div>

    <div class="section">
      <div class="section-title">由您取消或变更</div>
      <div class="paragraph">您可以通过取消预订（关于行程日期、目的地、行程出发地、住宿或交通工具）。</div>
      <div class="paragraph">除非相关旅行服务提供商根据其规则和限制（且该等规则和限制在您进行预订之前已提供给您）允许，否则您不会自动享有取消预订的权利。</div>
      <div class="paragraph">请阅读相关规则和限制，以便您了解哪些条款适用于您的预订。例如：</div>

      <div class="list">
        <div class="list-item">如果您预订了住宿，且您未在相关取消政策期限之前取消或变更预订，您可能需要按照相关规则和限制中所示支付取消或变更费用</div>
        <div class="list-item">一些住宿方不允许在预订后取消或变更预订</div>
        <div class="list-item">如果您预订的是“到店付款”订单，且您没有按时入住或取消预订，则住宿接待方可能会根据相关规则和限制收取“预订后未入住”或取消费用</div>
        <div class="list-item">如果您预订后未入住，或未能使用所预订的部分或全部旅行服务，根据相关规则和限制，未使用的部分可能需由您自行承担费用</div>
        <div class="list-item">如果取消影响到订单上的多个人，将针对该取消的订单中的每个人分别收取任何适用的取消费用</div>
      </div>

      <div class="paragraph">
        如果您希望取消或变更预订的任何部分，且相关旅行服务提供商允许此类取消或变更，则除了旅行服务提供商收取的任何费用外，我们也可能向您收取管理费用。如果此类管理费用适用，我们会在您同意进行变更/取消之前通知您。
      </div>
    </div>

    <div class="section">
      <div class="section-title">其他取消或变更</div>
      <div class="paragraph">如果预订的全额款项，或任何适用的取消/变更费用或与预订相关的费用未在付费期限内收到，则我们（及相关的旅行服务提供商）可能会取消您的预订。</div>
      <div class="paragraph">
        由于各种原因（例如因直连故障而导致超额预订，或由于飓风等原因导致住宿关闭），旅行服务提供商或我们可能会取消或变更预订。如果发生这种情况，我们将尽合理努力尽快通知您，并在可能的情况下提供替代选择/协助，或者退款。
      </div>
    </div>

    <div class="section">
      <div class="section-title">退款</div>
      <div class="paragraph">任何退款将通过您最初预订时使用的付款方式退还给您。此类退款将由收取您最初付款的一方处理。我们看不到旅行服务提供商的退款流程。除非在预订过程中另有说明，否则我们的费用不予退还。</div>
    </div>
  </div>
</template>
<script setup lang="ts"></script>
<style scoped lang="less">
.main-content {
  line-height: 1.6;
  margin: 0px auto;
  max-width: 1160px;
  padding: 0px 20px 20px;
  color: #333;
  background-color: #fff;
}
.title {
  font-size: 36px;
  font-weight: bold;
  color: #2d3748;
  margin-bottom: 10px;
}
.revise-date {
  font-size: 16px;
  color: #718096;
}
.company {
  font-size: 18px;
  color: #4a5568;
  margin: 30px 0;
  text-align: center;
}
.section {
  margin-bottom: 40px;
}
.section-title {
  font-size: 22px;
  font-weight: bold;
  color: #2d3748;
  margin: 30px 0 20px;
  padding-left: 12px;
  border-left: 4px solid #4299e1;
}
.paragraph {
  font-size: 16px;
  margin: 15px 0;
  line-height: 1.8;
  color: #4a5568;
}
.list {
  margin: 15px 0 15px 30px;
}
.list-item {
  font-size: 16px;
  margin: 12px 0;
  color: #4a5568;
  position: relative;
  padding-left: 10px;
}
.highlight {
  color: #e53e3e;
  font-weight: 500;
}
</style>
